#include <avr/io.h>
#include <util/delay.h>
#define F_CPU 16000000UL

void setup() {
    Serial.begin(9600);  // Inicializa a comunicação serial
    DDRB = (1 << 5) | (1 << 4) | (1 << 3);  // Configura os pinos como saída
}

void loop() {
    // Acende LED Verde (PB5)
    PORTB = (1 << 5);
    Serial.println("LED VERDE ACESO");
    _delay_ms(1000);

    // Desliga o LED Verde
    PORTB &= ~(1 << 5);
    Serial.println("LED VERDE APAGADO");

    // Acende LED Amarelo (PB4)
    PORTB = (1 << 4);
    Serial.println("LED AMARELO ACESO");
    _delay_ms(500);

    // Desliga o LED Amarelo
    PORTB &= ~(1 << 4);
    Serial.println("LED AMARELO APAGADO");

    // Acende LED Vermelho (PB3)
    PORTB = (1 << 3);
    Serial.println("LED VERMELHO ACESO");
    _delay_ms(1500);

    // Desliga o LED Vermelho
    PORTB &= ~(1 << 3);
    Serial.println("LED VERMELHO APAGADO");
}
