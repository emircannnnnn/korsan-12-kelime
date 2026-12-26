# 3. PBR Materials

PBR Materials ekle. Kutu gibi gövdeleri ayrıntılı gemi gövdesiyle değiştir ve düz renkleri gerçek malzemeye çevir. Yelkenler ve gökyüzü şimdilik aynı kalsın. Tahtaya damar, tahta arası ve suya yakın ıslaklık; yelkene leke; adaya kum, ot ve kaya geçişi ver. Normal, roughness ve ambient occlusion hesapla. Su gökyüzünü Fresnel ile yansıtsın.

Örnek uygulama bu depoda: `src/glsl.js` içinde `f[1]`, `f[2]`, `f[3]`, `f[4]`. Sayıları oradan aynen al, bu adım dışında hiçbir şeyi değiştirme.
