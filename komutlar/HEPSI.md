# 12 komut

Komutlar bu depodaki koda göre yazıldı. Her birini yapay zekana sırayla ver.

## 1. Gerstner Waves

Gerstner Waves ekle. Denizi düz mavi bir yüzey olmaktan çıkar. Farklı yön ve boyda 5 Gerstner dalgasını topla; su yükselirken tepeye doğru yana da kaysın. Derin yer koyu, tepe açık mavi olsun.

Örnek uygulama bu depoda: `src/glsl.js` içinde `DD(` satırları, `src/ana.js` içinde `DAL` ve `GEN`. Sayıları oradan aynen al, bu adım dışında hiçbir şeyi değiştirme.

## 2. Buoyancy

Buoyancy ekle. Her geminin burnunda, kıçında, sağında ve solunda dalga yüksekliğini ölç. Gemiyi bu dört noktaya göre yükselt, öne arkaya ve yana yatır. Arkasında köpük izi bırak.

Örnek uygulama bu depoda: `src/ana.js` içinde `yerlestir`. Sayıları oradan aynen al, bu adım dışında hiçbir şeyi değiştirme.

## 3. PBR Materials

PBR Materials ekle. Kutu gibi gövdeleri ayrıntılı gemi gövdesiyle değiştir ve düz renkleri gerçek malzemeye çevir. Yelkenler ve gökyüzü şimdilik aynı kalsın. Tahtaya damar, tahta arası ve suya yakın ıslaklık; yelkene leke; adaya kum, ot ve kaya geçişi ver. Normal, roughness ve ambient occlusion hesapla. Su gökyüzünü Fresnel ile yansıtsın.

Örnek uygulama bu depoda: `src/glsl.js` içinde `f[1]`, `f[2]`, `f[3]`, `f[4]`. Sayıları oradan aynen al, bu adım dışında hiçbir şeyi değiştirme.

## 4. Cloth Simulation

Cloth Simulation ekle. Düz levha yelkenlerin yerine direk, halat ve kat kat yelken koy. Yelkenleri rüzgâra göre öne şişir, üstünden iki farklı hızda dalga geçir. Kenarlar direğe bağlı kalsın. Bayrak da dalgalansın.

Örnek uygulama bu depoda: `src/glsl.js` içinde `adim<4.`, `src/gemi.js` içinde `yelken`. Sayıları oradan aynen al, bu adım dışında hiçbir şeyi değiştirme.

## 5. GPU Instancing

GPU Instancing ekle. Tek bir palmiye ve tek bir ağaç modelini InstancedMesh ile binlerce kez çiz. Kumsala palmiye, yukarıya sık ağaç koy. Boy ve yönleri rastgele olsun.

Örnek uygulama bu depoda: `src/ana.js` içinde `dag2`, `src/gemi.js` içinde `palmiye` ve `agac`. Sayıları oradan aynen al, bu adım dışında hiçbir şeyi değiştirme.

## 6. Soft Shadows

Soft Shadows ekle. Güneşi ufka indir ve turuncu yap. 4096 gölge haritası ekle; gölge nesneye yakınken keskin, uzaklaştıkça yumuşak olsun (PCSS). Işık yelkenin arkasından sızsın.

Örnek uygulama bu depoda: `src/glsl.js` içinde `f[5]` ve `golgeOku`. Sayıları oradan aynen al, bu adım dışında hiçbir şeyi değiştirme.

## 7. Volumetric Clouds

Volumetric Clouds ekle. Gökyüzüne 52-118 metre arasında bir bulut tabakası koy ve içinde 22 adımlı ışın yürüt. Hava geceye dönsün, dalgalar büyüsün, suyun üstüne sis çöksün. Gemilere soğuk kenar ışığı ver, sonda ACES ton eşlemesi uygula.

Örnek uygulama bu depoda: `src/glsl.js` içinde `bulut`, `f[6]`, `f[9]`, `f[10]`, `f[12]`. Sayıları oradan aynen al, bu adım dışında hiçbir şeyi değiştirme.

## 8. GPU Particles

GPU Particles ekle. Kamerayı takip eden kutuda 7000 yağmur çizgisini ekran kartında hareket ettir. Suya damla halkaları ekle. Her kareyi 8-12 alt kareden toplayıp hareket bulanıklığı ver.

Örnek uygulama bu depoda: `src/glsl.js` içinde `YAG_V`, `src/ana.js` içinde `yag` ve `kapak`. Sayıları oradan aynen al, bu adım dışında hiçbir şeyi değiştirme.

## 9. Emissive Bloom

Emissive Bloom ekle. Fener ve pencereleri 1'in üstünde HDR parlaklıkla yak, çevrelerine ışık versinler. Parlak yerleri 5 kademeli bloom ile yay. Suda ekran uzayı yansıması açıp ışıkları suya düşür.

Örnek uygulama bu depoda: `src/glsl.js` içinde `f[11]`, `f[7]`, `BLUR_F`. Sayıları oradan aynen al, bu adım dışında hiçbir şeyi değiştirme.

## 10. Fractal Lightning

Fractal Lightning ekle. Şimşeği kısa kırık parçalardan kur, rastgele yerlerde daha ince dallara ayır. Yarım saniyeden kısa görünsün, titresin; çaktığında bulutu ve denizi aydınlatsın.

Örnek uygulama bu depoda: `src/ana.js` içinde `SIM`, `dal`, `simsek`. Sayıları oradan aynen al, bu adım dışında hiçbir şeyi değiştirme.

## 11. Voronoi Fracture

Voronoi Fracture ekle. Rakip geminin üzerinde 110 rastgele çekirdek seç, her üçgeni en yakın çekirdeğe bağla. Top isabet edince parçalar dönerek savrulsun, suya düşüp yüzsün ve batsın. Ateş ve duman ekle.

Örnek uygulama bu depoda: `src/gemi.js` içinde `kir`, `src/glsl.js` içinde `uPar`. Sayıları oradan aynen al, bu adım dışında hiçbir şeyi değiştirme.

## 12. Inverse Kinematics

Inverse Kinematics ekle. Kraken kolunu 24 eklemli zincir yap ve FABRIK ile çöz: dibi denizde sabit, ucu hedefe uzansın. Kol gemiyi sarsın ve sudan kaldırsın. Diğer kollar kıvrılıp sallansın.

Örnek uygulama bu depoda: `src/ana.js` içinde `kolCoz`, `src/glsl.js` içinde `kol[`. Sayıları oradan aynen al, bu adım dışında hiçbir şeyi değiştirme.
