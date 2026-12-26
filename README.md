# 12 kelimeyle korsan oyunu

Emir Truvax videosundaki sahnenin çalışan hâli. Aynı deniz dümdüz maviyle başlıyor, 12 oyun terimiyle gece fırtınasına, parçalanan gemilere ve krakene dönüşüyor.

## Çalıştır

1. Yeşil **Code** düğmesinden **Download ZIP** de, klasörü aç.
2. `index.html` dosyasına çift tıkla. Kurulum gerekmez.
3. Listeden bir kelimeye tıkla ya da klavyede ok tuşlarını kullan.

Chrome ya da Edge ve ayrı bir ekran kartı önerilir. Yavaşsa kalite düğmesini "hızlı"da bırak.

**Videodaki akışı oynat** düğmesi videodaki 48 saniyeyi aynı kamerayla oynatır. "Kalite: video" seçeneği videodaki kare kalitesini kullanır, bilgisayarı yorabilir.

## Kendi oyununda kullan

`komutlar/` klasöründe her kelimenin hazır komutu var, hepsi bir arada: [komutlar/HEPSI.md](komutlar/HEPSI.md).

- **Videodakinin aynısı** için bu depoyu çalıştır. Kod aynı kod.
- **Kendi projen** için komutu yapay zekana ver ve bu depoyu da göster. Senin sahnen farklı olduğu için sonuç benzer olur, birebir aynı olmaz.

## Kodu değiştir

```
npm install
npm start
```

Sonra tarayıcıda `http://localhost:8012` aç.

| Dosya | Ne yapar |
|---|---|
| `src/glsl.js` | Görüntü kodu. `f[1]`-`f[12]` görüntü özellikleridir; hangi adımda açıldıklarını `src/ana.js` içindeki `ESLE` belirler |
| `src/ana.js` | Deniz, adalar, yarış, kamera, şimşek, kraken (IK), kare çizimi |
| `src/gemi.js` | Kaba ve ayrıntılı gemi, palmiye, ağaç, Voronoi kırılması |
| `src/parca.js` | Parçaları birleştiren yardımcı |
| `zaman.json` | Kelimelerin videodaki saniyeleri |

Hazır model ya da görsel kullanılmadı, her şey kodla çiziliyor. Çizim kütüphanesi: [three.js](https://threejs.org) (MIT).

Not: 4. adımdaki yelken hareketi gölgeleyicide hesaplanan rüzgâr dalgasıdır, fizik motoruyla çözülen kumaş değildir.
