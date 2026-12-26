# 7. Screen Space Reflection

Screen Space Reflection ekle. Suda yansıma ışınını derinlik üzerinde 40 adım yürüt. Kıç pencereleri, fenerler ve yelkenler suya yansısın. Yansıma gücü 0.42 + 0.58 * Fresnel olsun.

Örnek uygulama bu depoda: `src/glsl.js` içinde `f[7]`, `src/ana.js` içinde `D` karşılaştırmaları. Sayıları oradan aynen al, bu adım dışında hiçbir şeyi değiştirme.
