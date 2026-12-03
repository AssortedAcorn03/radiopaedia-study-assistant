# Radiopaedia Study Assistant

Aplicación web para estudiar radiología con **Flashcards**, **Modo Quiz**, **Explorador de Radiopaedia** y soporte para **OAuth 2.0**.

## Cómo compartirla con otra persona

### Opción 1: Enviar la carpeta (ZIP)
1. Comprime la carpeta `radiopaedia-study-assistant` en un `.zip`.
2. La otra persona solo necesita tener **Node.js (v18+)** instalado.
3. En la carpeta, ejecuta:
   ```bash
   npm start
   ```
4. Abre `http://localhost:3456` en su navegador.
   *(Las Flashcards, el Quiz y el Explorador funcionan de inmediato sin necesidad de configurar API).*

### Opción 2: Subirla a internet gratis (para compartir solo un link)
Puedes subir esta carpeta a **GitHub** y conectarla a **Render.com** o **Railway.app** como un *Web Service*:
- **Build Command:** *(dejar vacío)*
- **Start Command:** `npm start`
- **Variables de entorno (opcional, para OAuth):**
  - `RADIOPAEDIA_CLIENT_ID`
  - `RADIOPAEDIA_CLIENT_SECRET`
  - `RADIOPAEDIA_REDIRECT_URI` (por defecto `urn:ietf:wg:oauth:2.0:oob`)
