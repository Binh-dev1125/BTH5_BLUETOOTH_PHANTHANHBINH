#include <DHT.h>

#define DHTPIN 7     // chân data nối vào D2
#define DHTTYPE DHT11

DHT dht(DHTPIN, DHTTYPE);

unsigned long lastMillis = 0;
const unsigned long interval = 2000; // gửi mỗi 2s

void setup() {
  Serial.begin(9600);
  dht.begin();
}

void loop() {
  unsigned long now = millis();
  if (now - lastMillis >= interval) {
    lastMillis = now;
    float h = dht.readHumidity();
    float t = dht.readTemperature(); // độ C

    if (isnan(h) || isnan(t)) {
      Serial.println("{\"error\":\"read_failed\"}");
    } else {
      // gửi 1 dòng JSON
      Serial.print("{\"temp\":");
      Serial.print(t, 1);
      Serial.print(",\"hum\":");
      Serial.print(h, 1);
      Serial.println("}");
    }
  }
}
