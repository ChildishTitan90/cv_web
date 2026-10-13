**Levantar servidor nativo:** 1 min.
Ve a la terminal de PowerShell que ya tienes abierta en VS Code (donde ejecutaste los comandos de `git switch`). Asegúrate de estar en la ruta `...\practicas>` y ejecuta **uno** de estos comandos para iniciar un servidor en el puerto 8080:

Con Python:

```bash
python -m http.server 8080

```

O con Node.js:

```bash
npx http-server -p 8080

```


**Verificar en el navegador:** 1 min.
Abre tu navegador y entra manualmente a `http://localhost:8080/index.html`. Para comprobar que funcionó, deberías ver el texto "Hola, soy un estudiante de programación." sin que la página se quede cargando en blanco.