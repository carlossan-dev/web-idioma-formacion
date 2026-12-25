<div align="center">

<br>

# HEBREO MODERNO · LENGUA, LITERATURA Y CULTURA
### Plataforma Académica y Semblanza Literaria · Carlos Sánchez Mora

*Enseñanza en línea de hebreo moderno (MCER A1–B1), taller introductorio de yiddish y traducción poética.*

<br>

[**Visitar Sitio en Vivo →**](https://carlossan-dev.github.io/web-idioma-formacion) &nbsp;·&nbsp; [**Semblanza Académica →**](https://carlossan-dev.github.io/web-idioma-formacion/trayectoria)

<br>

---

</div>

## I. Concepción Editorial y Propósito

Este repositorio aloja el código fuente de la plataforma educativa y editorial de **Carlos Sánchez Mora**, profesor de hebreo moderno y traductor literario. El proyecto está concebido bajo un enfoque académico, laico y humanista que articula el aprendizaje sistemático de la lengua con el acercamiento a su tradición literaria y cultural.

Desde la perspectiva del diseño de interfaz (**UI/UX**), la arquitectura visual retoma la sobriedad tipográfica de las colecciones editoriales universitarias: jerarquía clara, lectura descansada sobre tonos marfil, acentos en azul marino, terracota y oro antiguo, así como aislamiento bidireccional nativo (`LTR` / `RTL`) para la convivencia armónica entre el español y el alfabeto hebreo (`א · ב · ג`).

---

## II. Arquitectura del Proyecto

El sitio está construido bajo una **arquitectura web estática multi-página** sin dependencias externas ni *frameworks* pesados, garantizando velocidad de carga inmediata, accesibilidad universal y compatibilidad nativa con **GitHub Pages**.

```text
web-idioma-formacion/
├── index.html                  # Portada principal: Oferta académica (A1–B1), Yiddish, Metodología y Contacto
├── trayectoria.html            # Subpágina dedicada: Semblanza académica íntegra (I–VI) y Filosofía docente
├── sitemap.xml                 # Mapa XML oficial para rastreo e indexación en motores de búsqueda
├── robots.txt                  # Protocolo de directivas para rastreadores web (Googlebot / Bingbot)
├── README.md                   # Memoria descriptiva y aviso de propiedad intelectual del repositorio
└── assets/
    ├── css/
    │   └── styles.css          # Sistema de diseño editorial, tokens cromáticos y texturas SVG procedurales
    ├── js/
    │   └── main.js             # Interactividad defensiva: acordeones WAI-ARIA, navegación y WhatsApp dinámico
    └── img/
        └── og-hebreo-02-contraste.png   # Imagen optimizada para vista previa social (Open Graph)
```

---

## III. Principios de Ingeniería, Accesibilidad y Seguridad

* **Estándares W3C y Semántica HTML5:** Estructura documental jerárquica con etiquetas semánticas, metadatos canónicos, protocolo *Open Graph* y datos estructurados **Schema.org (`JSON-LD`)**.
* **Tipografía Bidireccional (Unicode BiDi):** Implementación rigurosa de `lang="he" dir="rtl"` junto con `unicode-bidi: isolate` en CSS para preservar la integridad de signos de puntuación en textos bilingües.
* **Accesibilidad Universal (WCAG 2.1/2.2 & WAI-ARIA):** Contraste cromático verificado (AA/AAA), navegación completa mediante teclado (`Tab`, `Enter`, `Escape`), enlaces de salto directo y respeto a las preferencias del sistema (`prefers-reduced-motion` y `forced-colors`).
* **Mejora Progresiva (*Progressive Enhancement*):** El contenido esencial y los temarios son accesibles incluso sin ejecución de JavaScript.
* **Blindaje de Seguridad (OWASP):** Política estricta `Content-Security-Policy` (CSP), prevención de *Cross-Site Scripting* (`XSS`) mediante manipulación textual segura (`textContent`) y protección `rel="noopener noreferrer"` en enlaces externos.

---

## IV. Paleta Editorial y Sistema Tipográfico

| Elemento | Especificación Técnica | Referencia Visual |
| :--- | :--- | :--- |
| **Tipografía Literaria** | `EB Garamond` (Google Fonts) | Títulos editoriales, citas y numeración romana |
| **Tipografía Funcional** | `Source Sans 3` (Google Fonts) | Cuerpo de texto, navegación y metadatos operativos |
| **Tipografía Hebrea** | `Assistant` (Google Fonts) | Caracteres y textos en hebreo y yiddish (`RTL`) |
| **Color Estructural** | `#10243A` (`--navy`) | Autoridad académica y contraste institucional |
| **Lienzo Editorial** | `#F7F5F0` (`--ivory`) | Papel marfil con grano procedural SVG en línea |
| **Acentos Cromáticos** | `#B65A43` (`--terracotta`) · `#B99A68` (`--gold`) | Llamados a la acción y filetes ornamentales |

---

## V. Propiedad Intelectual y Derechos de Autor

**© 2026 Carlos Sánchez Mora. Todos los derechos reservados.**

1. **Contenidos Académicos y Obra Literaria:** Todos los textos originales, programas de estudio, descripciones de cursos (Niveles A1–B1 y Taller de Yiddish), semblanza curricular, traducciones literarias referenciadas e identidad editorial contenidos en este sitio web son propiedad intelectual exclusiva de **Carlos Sánchez Mora**, protegidos por la Ley Federal del Derecho de Autor (México) y los tratados internacionales aplicables. Queda estrictamente prohibida su reproducción total o parcial, distribución, adaptación o uso con fines comerciales o docentes por terceros sin autorización previa y por escrito del autor.
2. **Código Fuente y Arquitectura de Interfaz:** El código fuente (`HTML5`, `CSS3` y `JavaScript`) se publica en este repositorio únicamente con fines de transparencia técnica, auditoría de accesibilidad y despliegue en **GitHub Pages**. Su visualización pública no otorga licencia alguna para clonar, redistribuir ni comercializar la identidad visual ni la marca académica del titular.
3. **Recursos Gráficos de Terceros:** Las fotografías ambientales utilizadas en la portada y la sección metodológica pertenecen a sus respectivos autores bajo licencia libre de **Pexels**, con atribución explícita en el código fuente y en la interfaz del sitio.

---

<div align="center">

<sub>© 2026 Carlos Sánchez Mora · Enseñanza de lenguas y formación académica en línea · Ciudad de México</sub>

</div>
