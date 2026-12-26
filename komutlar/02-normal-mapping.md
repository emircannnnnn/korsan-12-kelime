# 2. Normal Mapping

Normal Mapping ekle. Su yüzeyine üç ölçekli noise yüksekliğinden normal hesapla ve büyük dalgaları belirginleştir (genlik 0.35'ten 1.15'e). Tahta aralarına ve yelken kırışıklarına da aynı yöntemle normal ver. Uzakta etkiyi azalt.

Örnek uygulama bu depoda: `src/glsl.js` içinde `f[2]`, `src/ana.js` içinde `D` karşılaştırmaları. Sayıları oradan aynen al, bu adım dışında hiçbir şeyi değiştirme.
