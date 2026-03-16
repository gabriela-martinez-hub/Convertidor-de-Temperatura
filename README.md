# TALLER: "CONVERTIDOR DE TEMPERATURA LD&GM"
## 1. Descripción del Proyecto
Esta aplicación web permite realizar conversiones de temperatura entre las escalas Celsius (°C) y Fahrenheit (°F). El sistema procesa los datos mediante una arquitectura cliente-servidor:
* **Backend**: Desarrollado con Flask (microframework de Python), el cual gestiona las solicitudes mediante el método HTTP POST, procesa la lógica de conversión y retorna los resultados en formato JSON.
* **Frontend**: Desarrollado con HTML5, CSS3 (utilizando Bootstrap para el diseño responsivo) y JavaScript, permitiendo la interacción del usuario en tiempo real y la exportación de resultados a un reporte profesional en formato PDF mediante la librería jsPDF.

## 2. Paso a Paso para la Ejecución del Proyecto
Para organizar el proyecto, decidimos utilizar un **entorno virtual**. Esto es básicamente una carpeta especial que mantiene las herramientas de nuestro programa separadas del resto de nuestra computadora, evitando así que surjan conflictos con otros programas que tengamos instalados. Elegimos el comando `venv` porque es la forma más directa y sencilla de hacerlo sin tener que instalar programas adicionales.

### A. Preparación del Entorno (Solo la primera vez)
1. **Crear el entorno virtual**: Escribe esto en tu terminal para generar la carpeta del entorno.
   ```bash
   python -m venv env
   ```
   **Observación**: La terminal debe estar dentro de la carpeta en la que estamos trabajando.

2. **Activar el entorno virtual**: Con este comando, le decimos a la terminal que empiece a trabajar dentro de esa carpeta especial.
    ```bash
   .\env\Scripts\activate
   ```
   **Observación**: Es posible que cuando ejecute el comando anterior te salga un error, en este caso sería normal, ya que se trata sobre un mensaje error sobre "restricción de scripts", por lo que en este caso ejecutas el siguiente código para poder avanzar, eso sí, al ejecutar este código vuelve a intentar activar el ambiente que se creo.

   ```bash
   Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope Process
   ```
### Instrucciones de instalación:
Con el entorno virtual previamente activado, ejecuta el siguiente comando en tu terminal:
  ```bash
  pip install -r requeriments.txt
  ```
Comando el cual le dice a pip que instale todas las librerías de python que están listadas junto con su versión en un archivo llamado requirements.txt

### A. Ejecución del Servidor
Cada vez que quieras usar la aplicación, sigue estos pasos:
1. **Activar el entorno**(si no lo has hecho)
   ```bash
   python -m venv env
   ```
2. **Iniciar el servidor**: Ejecuta el archivo que contiene la lógica de nuestra API.
    ```bash
   python backend.py


## 4. Estructura del Proyecto
La organización de los archivos se divide en dos módulos principales (Backend y Frontend), además del entorno virtual y la documentación. A continuación, se detalla la jerarquía de carpetas:

```
Convertidor/
│
├── backend/
│   ├── backend.py          # Lógica del servidor y rutas de la API
│
├── requirements.txt        # Dependencias del proyecto (Flask, CORS)
│
├── Frontend/
│   ├── index.html          # Estructura principal de la interfaz
│   ├── Frontend.js         # Lógica del cliente y generación de PDF
│   └── Style.css           # Estilos personalizados y paleta de colores
│
├── env/                    # Entorno virtual de Python
└── README.md               # Documentación obligatoria del proyecto
```
## 5. Documentación Detallada de la API

La API funciona como el **puente de comunicación** entre la interfaz de usuario y la lógica de procesamiento.  

### Especificación del Endpoint

**URL Base**
```
http://127.0.0.1:5000
```

**Ruta Específica**
```
/convertidor
```
**Protocolo**
```
HTTP/1.1
```

---

### Método HTTP: POST

En este proyecto se utilizó el método POST siguiendo las especificaciones obligatorias del taller. Gracias a esta instrucción, pudimos observar diferencias clave en cómo se maneja la información en la web:
* **Envío de datos**: A diferencia del método GET (que muestra los datos en la URL), el método POST nos permitió enviar un objeto JSON estructurado "escondido" en el cuerpo de la petición. Esto hace que la comunicación entre nuestro formulario y el servidor Flask sea más organizada.

* **Comportamiento en el navegador**: Un detalle interesante que aprendimos es que, si intentas abrir el enlace de la API directamente en el navegador, verás un error. Esto no significa que el código esté mal, sino que es una validación: el navegador intenta "entrar" usando GET, pero nuestra API está diseñada exclusivamente para recibir datos por POST, tal como se pidió en el taller.

## Parámetros Esperados y Validación

El servidor espera un **objeto JSON** con tipos de datos específicos.  
Si estos tipos no coinciden (por ejemplo, enviar texto en lugar de un número en `valor`), el servidor está diseñado para **manejar la excepción**.

| Parámetro | Tipo | Descripción | Valores Permitidos |
|-----------|------|-------------|--------------------|
| valor | Float / Int | La magnitud térmica a transformar | Cualquier número real |
| origen | String | La unidad de medida actual | `"C"`, `"F"` |
| destino | String | La unidad de medida objetivo | `"C"`, `"F"` |

---

### Ejemplo de Request (Petición)

Desde `frontend.js`, se envía una **solicitud asíncrona** mediante la función `fetch`.  
Este es un ejemplo de la estructura de datos que viaja hacia el servidor:

```json
    "valor": 25.5,
    "origen": "C",
    "destino": "F"
```

---

### Ejemplo de Response (Respuesta del Servidor)

Cuando el backend procesa la solicitud exitosamente, devuelve un **código de estado `200 (Success)`**.

La respuesta es un objeto **JSON** que no solo contiene el resultado, sino que también hace un **"eco" de los datos originales** para permitir al frontend validar la información.

```json
    "valor_original": 25.5,
    "escala_origen": "C",
    "valor_convertido": 77.9,
    "escala_destino": "F"
```