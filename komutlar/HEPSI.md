# 12 komut

Komutlar bu depodaki `src/glsl.js` ve `src/ana.js` dosyalarına göre yazıldı. Her birini yapay zekana sırayla ver.

## 1. Procedural Noise

Procedural Noise ekle. Denizi düz mavi bırakma. fbm noise ile koyu ve açık turkuaz su, dalga tepesinde ve geminin arkasında köpük üret. Tahtaya damar, yelkene leke, adaya kum-ot-kaya geçişi, gökyüzüne bulut ekle. Işık düz gündüz ışığı kalsın.

Örnek uygulama bu depoda: `src/glsl.js` içinde `f[1]`, `src/ana.js` içinde `D` karşılaştırmaları. Sayıları oradan aynen al, bu adım dışında hiçbir şeyi değiştirme.

## 2. Normal Mapping

Normal Mapping ekle. Su yüzeyine üç ölçekli noise yüksekliğinden normal hesapla ve büyük dalgaları belirginleştir (genlik 0.35'ten 1.15'e). Tahta aralarına ve yelken kırışıklarına da aynı yöntemle normal ver. Uzakta etkiyi azalt.

Örnek uygulama bu depoda: `src/glsl.js` içinde `f[2]`, `src/ana.js` içinde `D` karşılaştırmaları. Sayıları oradan aynen al, bu adım dışında hiçbir şeyi değiştirme.

## 3. Roughness Map

Roughness Map ekle. Suyun roughness değerini 0.13, köpüğün 0.7 yap; su gökyüzünü Fresnel ile yansıtsın. Teknenin suya yakın tahtaları ıslak (0.24), üst tahtalar mat (0.78) olsun. Yelken ve kaya mat kalsın.

Örnek uygulama bu depoda: `src/glsl.js` içinde `f[3]`, `src/ana.js` içinde `D` karşılaştırmaları. Sayıları oradan aynen al, bu adım dışında hiçbir şeyi değiştirme.

## 4. Ambient Occlusion

Ambient Occlusion ekle. Derinlik ve normalden 14 örnekli ekran uzayı AO hesapla, yarıçap 0.25-3.6 metre. Gövdenin suya değdiği yer, güverte, yelken araları ve kaya dipleri koyulaşsın.

Örnek uygulama bu depoda: `src/glsl.js` içinde `f[4]`, `src/ana.js` içinde `D` karşılaştırmaları. Sayıları oradan aynen al, bu adım dışında hiçbir şeyi değiştirme.

## 5. Soft Shadows

Soft Shadows ekle. Güneşi ufka indir, rengini turuncu yap. 4096 gölge haritası ekle; gölge nesneye yakınken keskin, uzaklaştıkça yumuşak olsun (PCSS, 16 örnek). Gemilerin gölgesi suya düşsün, yelkenin arkasından ışık sızsın.

Örnek uygulama bu depoda: `src/glsl.js` içinde `f[5]`, `src/ana.js` içinde `D` karşılaştırmaları. Sayıları oradan aynen al, bu adım dışında hiçbir şeyi değiştirme.

## 6. Rain Particles

Rain Particles ekle. Havayı gece fırtınasına çevir: koyu gökyüzü, dolunay, arada şimşek, dalga genliği 1.75. Kamerayı takip eden 34x26x60 metrelik kutuda 7000 instanced yağmur çizgisi yağdır, suya damla halkaları ekle.

Örnek uygulama bu depoda: `src/glsl.js` içinde `f[6]`, `src/ana.js` içinde `D` karşılaştırmaları. Sayıları oradan aynen al, bu adım dışında hiçbir şeyi değiştirme.

## 7. Screen Space Reflection

Screen Space Reflection ekle. Suda yansıma ışınını derinlik üzerinde 40 adım yürüt. Kıç pencereleri, fenerler ve yelkenler suya yansısın. Yansıma gücü 0.42 + 0.58 * Fresnel olsun.

Örnek uygulama bu depoda: `src/glsl.js` içinde `f[7]`, `src/ana.js` içinde `D` karşılaştırmaları. Sayıları oradan aynen al, bu adım dışında hiçbir şeyi değiştirme.

## 8. Motion Blur

Motion Blur ekle. Her kareyi 1.3 kare süren pozlama içinde 8-12 alt kareden topla. Yağmur ve su aksın, takip edilen gemi net kalsın.

Örnek uygulama bu depoda: `src/glsl.js` içinde `f[8]`, `src/ana.js` içinde `D` karşılaştırmaları. Sayıları oradan aynen al, bu adım dışında hiçbir şeyi değiştirme.

## 9. Fresnel Rim Light

Fresnel Rim Light ekle. Gemilere (1 - N.V) üssü 2.3 ile soğuk mavi kenar ışığı ekle. Rengini aydan ve en yakın fenerden al. Suya, adalara ve kayalara uygulama.

Örnek uygulama bu depoda: `src/glsl.js` içinde `f[9]`, `src/ana.js` içinde `D` karşılaştırmaları. Sayıları oradan aynen al, bu adım dışında hiçbir şeyi değiştirme.

## 10. Volumetric Fog

Volumetric Fog ekle. Kameradan 130 metreye kadar 18 adımlı ışın yürüt. Yoğunluk noise ile değişsin, suya yakın artsın. Gemi fenerlerinin ve renkli fenerlerin çevresinde ışık halesi oluşsun.

Örnek uygulama bu depoda: `src/glsl.js` içinde `f[10]`, `src/ana.js` içinde `D` karşılaştırmaları. Sayıları oradan aynen al, bu adım dışında hiçbir şeyi değiştirme.

## 11. Emissive Bloom

Emissive Bloom ekle. Fener, pencere ve top ateşini 1'in üstünde HDR parlaklığa çıkar, çevrelerine verdikleri ışığı artır. 1.0 eşiğinin üstünü 5 kademeli bloom ile yay.

Örnek uygulama bu depoda: `src/glsl.js` içinde `f[11]`, `src/ana.js` içinde `D` karşılaştırmaları. Sayıları oradan aynen al, bu adım dışında hiçbir şeyi değiştirme.

## 12. ACES Filmic Tone Mapping

ACES Filmic Tone Mapping ekle. Görüntüyü en sona kadar HDR tut. Sonda pozlamayı 1.55 yapıp ACES uygula, hafif kontrast, %18 doygunluk ve köşe karartması ekle.

Örnek uygulama bu depoda: `src/glsl.js` içinde `f[12]`, `src/ana.js` içinde `D` karşılaştırmaları. Sayıları oradan aynen al, bu adım dışında hiçbir şeyi değiştirme.
