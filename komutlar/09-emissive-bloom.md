# 9. Emissive Bloom

Emissive Bloom ekle. Fener ve pencereleri 1'in üstünde HDR parlaklıkla yak, çevrelerine ışık versinler. Parlak yerleri 5 kademeli bloom ile yay. Suda ekran uzayı yansıması açıp ışıkları suya düşür.

Örnek uygulama bu depoda: `src/glsl.js` içinde `f[11]`, `f[7]`, `BLUR_F`. Sayıları oradan aynen al, bu adım dışında hiçbir şeyi değiştirme.
