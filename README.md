# Korsan oyunu: 12 komut

Yapay zekaya "gerçekçi yap" yazma, bu 12 komutu yaz. Three.js ile yapılmış bir gemi ve deniz sahnen olsun, komutları sırayla kopyalayıp yapay zekana ver. Bir komut çalışmadan sonrakine geçme.

Sahnen farklı olduğu için sonuç videodakine benzer olur, birebir aynı olmaz.

## 1. Gerstner Waves

```text
Gerstner Waves ekle. Denizi düz mavi bir yüzey olmaktan çıkar. Farklı yön ve boyda 5 Gerstner dalgasını topla; su yükselirken tepeye doğru yana da kaysın. Derin yer koyu, tepe açık mavi olsun. Bu adım dışında hiçbir şeyi değiştirme.
```

## 2. Buoyancy

```text
Buoyancy ekle. Her geminin burnunda, kıçında, sağında ve solunda dalga yüksekliğini ölç. Gemiyi bu dört noktaya göre yükselt, öne arkaya ve yana yatır. Arkasında köpük izi bırak. Bu adım dışında hiçbir şeyi değiştirme.
```

## 3. PBR Materials

```text
PBR Materials ekle. Kutu gibi gövdeleri ayrıntılı gemi gövdesiyle değiştir ve düz renkleri gerçek malzemeye çevir. Yelkenler ve gökyüzü şimdilik aynı kalsın. Tahtaya damar, tahta arası ve suya yakın ıslaklık; yelkene leke; adaya kum, ot ve kaya geçişi ver. Normal, roughness ve ambient occlusion hesapla. Su gökyüzünü Fresnel ile yansıtsın. Bu adım dışında hiçbir şeyi değiştirme.
```

## 4. Cloth Simulation

```text
Cloth Simulation ekle. Düz levha yelkenlerin yerine direk, halat ve kat kat yelken koy. Yelkenleri rüzgâra göre öne şişir, üstünden iki farklı hızda dalga geçir. Kenarlar direğe bağlı kalsın. Bayrak da dalgalansın. Bu adım dışında hiçbir şeyi değiştirme.
```

## 5. GPU Instancing

```text
GPU Instancing ekle. Tek bir palmiye ve tek bir ağaç modelini InstancedMesh ile binlerce kez çiz. Kumsala palmiye, yukarıya sık ağaç koy. Boy ve yönleri rastgele olsun. Bu adım dışında hiçbir şeyi değiştirme.
```

## 6. Soft Shadows

```text
Soft Shadows ekle. Güneşi ufka indir ve turuncu yap. 4096 gölge haritası ekle; gölge nesneye yakınken keskin, uzaklaştıkça yumuşak olsun (PCSS). Işık yelkenin arkasından sızsın. Bu adım dışında hiçbir şeyi değiştirme.
```

## 7. Volumetric Clouds

```text
Volumetric Clouds ekle. Gökyüzüne 52-118 metre arasında bir bulut tabakası koy ve içinde 22 adımlı ışın yürüt. Hava geceye dönsün, dalgalar büyüsün, suyun üstüne sis çöksün. Gemilere soğuk kenar ışığı ver, sonda ACES ton eşlemesi uygula. Bu adım dışında hiçbir şeyi değiştirme.
```

## 8. GPU Particles

```text
GPU Particles ekle. Kamerayı takip eden kutuda 7000 yağmur çizgisini ekran kartında hareket ettir. Suya damla halkaları ekle. Her kareyi 8-12 alt kareden toplayıp hareket bulanıklığı ver. Bu adım dışında hiçbir şeyi değiştirme.
```

## 9. Emissive Bloom

```text
Emissive Bloom ekle. Fener ve pencereleri 1'in üstünde HDR parlaklıkla yak, çevrelerine ışık versinler. Parlak yerleri 5 kademeli bloom ile yay. Suda ekran uzayı yansıması açıp ışıkları suya düşür. Bu adım dışında hiçbir şeyi değiştirme.
```

## 10. Fractal Lightning

```text
Fractal Lightning ekle. Şimşeği kısa kırık parçalardan kur, rastgele yerlerde daha ince dallara ayır. Yarım saniyeden kısa görünsün, titresin; çaktığında bulutu ve denizi aydınlatsın. Bu adım dışında hiçbir şeyi değiştirme.
```

## 11. Voronoi Fracture

```text
Voronoi Fracture ekle. Rakip geminin üzerinde 110 rastgele çekirdek seç, her üçgeni en yakın çekirdeğe bağla. Top isabet edince parçalar dönerek savrulsun, suya düşüp yüzsün ve batsın. Ateş ve duman ekle. Bu adım dışında hiçbir şeyi değiştirme.
```

## 12. Inverse Kinematics

```text
Inverse Kinematics ekle. Kraken kolunu 24 eklemli zincir yap ve FABRIK ile çöz: dibi denizde sabit, ucu hedefe uzansın. Kol gemiyi sarsın ve sudan kaldırsın. Diğer kollar kıvrılıp sallansın. Bu adım dışında hiçbir şeyi değiştirme.
```

---

Daha fazlası için Instagram'dan takip et ve YouTube kanalıma abone ol.

- Instagram: [@emirtruvax](https://www.instagram.com/emirtruvax/)
- YouTube: [Emir Truvax](https://www.youtube.com/@emirtruvax)
