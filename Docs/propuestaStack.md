# Propuesta de stack tecnológico - LostPet

Objetivo: registrar una mascota describiéndola en texto libre y que un modelo extraiga los datos del formulario, sin mostrar el formulario en pantalla.

Se comparan dos variantes: **LLM en la nube** (inferencia por API) y **LLM local** (inferencia en el dispositivo).

---

## 1. Stack con LLM en la nube

| Capa | Tecnología |
|---|---|
| App móvil | React Native 0.88 + Expo SDK 58 + expo-router |
| Formularios / validación | React Hook Form + Zod |
| Auth | Firebase Authentication (+ expo-secure-store, expo-local-authentication) |
| Base de datos | Cloud Firestore |
| Backend | Node.js 22 en Vercel Functions (serverless) |
| **LLM** | **Google Gemini 2.5 Flash-Lite** (capa gratis) |
| **Tecnología para usar el LLM** | **SDK `@google/genai`** (o `fetch` a la REST API) |
| Verificar sesión | `firebase-admin` (solo `verifyIdToken`) |
| Límite de uso | Contador por uid en Firestore (o Upstash Redis) |
| Web pública del QR | Export web de Expo en Vercel |
| Fotos | Cloudinary (capa gratis) |
| Push | Expo Notifications |
| Mapas | react-native-maps |
| Build / deploy | EAS Build + Vercel |

### Aclaración sobre TensorFlow

**No se necesita.** TensorFlow, TensorFlow Lite, ONNX o Transformers.js sirven para *ejecutar* el modelo en el dispositivo. Con un LLM por API no se ejecuta nada: solo se envía texto por HTTP y se recibe JSON. Por eso el stack es `Node + @google/genai`, no `Node + TensorFlow`.

La ruta local (Qwen2.5 1.5B con Transformers.js) existe y es gratis para siempre, pero ocupa ~1 GB de RAM, tarda segundos en un teléfono y extrae peor que Flash-Lite. TensorFlow solo entraría si más adelante se hace visión por computadora con un modelo propio.

---

## 2. Stack con LLM local (en el dispositivo)

| Capa | Tecnología |
|---|---|
| App móvil | React Native 0.88 + Expo SDK 58 + expo-router |
| Build | **EAS Build con dev client** (ya no sirve Expo Go: hay código nativo) |
| Runtime de inferencia | **`llama.rn`** (bindings de llama.cpp) o **`react-native-executorch`** |
| Modelo | **Qwen2.5 1.5B Instruct**, cuantizado **Q4_K_M** (≈1 GB) |
| Formato | **GGUF** (llama.cpp) o `.pte` (ExecuTorch) |
| Decodificación forzada | **Gramática GBNF** que obliga a devolver el JSON esperado |
| Validación | Zod (el mismo esquema compartido) |
| Descarga del modelo | `expo-file-system` desde Hugging Face, con checksum |
| Auth | Firebase Authentication |
| Base de datos | Cloud Firestore |
| Backend | **Ninguno para extraer** (solo `/api/report` del QR) |
| Fotos | Cloudinary |
| Deploy | EAS Build + Vercel (solo web pública) |

### Lo que cambia de verdad

- **TensorFlow no aparece.** Para LLM local se usa llama.cpp o ExecuTorch. TensorFlow Lite es para visión y modelos pequeños, no para generar JSON con un modelo de lenguaje.
- **La gramática GBNF es la pieza clave.** Sin ella, un modelo de 1.5B inventa formato; con ella, el sampler solo puede emitir tokens válidos del JSON. Eso compensa casi toda la pérdida de calidad frente a la nube.
- **El modelo no va en el APK.** Se descarga en el primer uso; si se empaqueta, la app pesa 1 GB y las tiendas lo frenan.
- **Requisitos reales:** ~2 GB de RAM libre, arm64, y entre 10 y 20 s por extracción en un teléfono de gama media. Con red, Flash-Lite tarda 1 s.

---

## 3. Resumen comparativo

| Criterio | Nube (Flash-Lite) | Local (Qwen2.5 1.5B) |
|---|---|---|
| Latencia por extracción | ~1 s | 10 - 20 s |
| Calidad de extracción | Alta | Media |
| Costo | Capa gratis, con límite diario | $0 siempre |
| Funciona sin internet | No | Sí |
| Complejidad de build | Baja (Expo Go sirve) | Alta (dev client obligatorio) |
| Peso de la app | Ligera | Modelo de ~1 GB descargado |
| Batería y calor | Sin impacto | Consumo notable |

Nota: "local" aplica solo a la inferencia. Firebase Auth y Firestore siguen siendo nube; si se quiere cero nube, la base pasa a SQLite y se pierde la página pública del QR.

---

## 4. Decisión sugerida

Empezar con **Gemini 2.5 Flash-Lite en Vercel** (menos código, mejor calidad, sin build nativo) y dejar la ruta local como experimento posterior para el modo sin conexión. Ambas variantes comparten el mismo esquema de Zod, así que el cambio de una a otra solo afecta a la capa de inferencia.

---

## 5. Flujo de la extracción

### Variante nube

[Pantalla con un solo campo de texto]
→ [Usuario escribe: "Luna, quiltro negro de 5 kilos, nació en 2022, chip 123456789012"]
→ [POST /api/extract con el idToken de Firebase]
→ [Función de Vercel verifica el token y el límite por uid]
→ [Gemini Flash-Lite responde con el JSON del esquema]
→ [Zod valida la respuesta]
→ [Tarjeta resumen: Nombre: Luna, Peso: 5 kg, Color: negro]
→ [Preguntas progresivas por los campos que falten]
→ [Guardar en users/{uid}/pets/{petId} con la regla ownerId == uid]
→ [Éxito: se genera el token público y el QR]

### Variante local

[Pantalla con un solo campo de texto]
→ [Usuario escribe la descripción]
→ [llama.rn carga el GGUF y decodifica con gramática GBNF]
→ [Zod valida la respuesta]
→ [Tarjeta resumen y preguntas progresivas]
→ [Guardar en Firestore cuando haya conexión]
→ [Éxito: se genera el token público y el QR]

### Caminos alternativos

- Sin red y sin modelo local: se guarda el texto con `estado: "pendiente"` y se extrae al recuperar la conexión.
- El modelo devuelve un JSON inválido: un reintento y, si vuelve a fallar, se abre el formulario manual como respaldo.
- Campos que casi nunca se extraen (microchip, fecha de nacimiento): siempre se preguntan después, nunca se inventan.

Nota: el flujo no incluye la foto. La imagen se agrega como paso aparte en la misma pantalla, porque ningún LLM de texto puede describir un archivo que no ha visto.
