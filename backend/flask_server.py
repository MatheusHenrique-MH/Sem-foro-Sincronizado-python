from flask import Flask, jsonify
import serial
import mysql.connector
import time

SERIAL_PORT = '/dev/ttyACM0'  
BAUD_RATE = 9600

db = mysql.connector.connect(
    host="localhost",
    user="semaforo_user",
    password="senha123",
    database="semaforo"
)
cursor = db.cursor()

cursor.execute("""
    CREATE TABLE IF NOT EXISTS eventos (
        id INT AUTO_INCREMENT PRIMARY KEY,
        led VARCHAR(10),
        acao VARCHAR(10),
        timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
""")
db.commit()

arduino = serial.Serial(SERIAL_PORT, BAUD_RATE, timeout=1)
time.sleep(2)  # Aguarda inicialização do Arduino

app = Flask(__name__)

@app.route('/eventos', methods=['GET'])
def get_eventos():
    cursor.execute("""
        SELECT led, acao 
        FROM eventos 
        WHERE timestamp = (SELECT MAX(timestamp) FROM eventos)
    """)
    eventos = cursor.fetchall()

    estado_semaforo = {"verde": "OFF", "amarelo": "OFF", "vermelho": "OFF"}

    for evento in eventos:
        estado_semaforo[evento[0]] = evento[1]

    return jsonify(estado_semaforo)

def capturar_dados():
    while True:
        try:
            linha = arduino.readline().decode('utf-8').strip()
            if linha:
                print("Recebido:", linha)

                if "ACESO" in linha:
                    acao = "ON"
                elif "APAGADO" in linha:
                    acao = "OFF"
                else:
                    continue

                if "VERDE" in linha:
                    led = "verde"
                elif "AMARELO" in linha:
                    led = "amarelo"
                elif "VERMELHO" in linha:
                    led = "vermelho"
                else:
                    continue

                cursor.execute("INSERT INTO eventos (led, acao) VALUES (%s, %s)", (led, acao))
                db.commit()
        except Exception as e:
            print("Erro:", e)

if __name__ == '__main__':
    import threading
    threading.Thread(target=capturar_dados, daemon=True).start()
    app.run(debug=True, port=5000)