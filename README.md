# 🎁 Amigo Secreto

Una aplicación web interactiva para organizar sorteos de amigo secreto de manera fácil y divertida.

![Amigo Secreto](assets/amigo-secreto.png)

## 📋 Descripción

Amigo Secreto es una aplicación web simple y elegante que permite a los usuarios crear listas de participantes y realizar sorteos aleatorios para determinar quién será el amigo secreto de cada persona. Perfecta para organizar intercambios de regalos en oficinas, familias o grupos de amigos.

## ✨ Características

- **Interfaz intuitiva**: Diseño limpio y fácil de usar
- **Agregar participantes**: Añade nombres de forma dinámica a la lista
- **Validación de entrada**: Evita nombres vacíos o duplicados
- **Sorteo aleatorio**: Selección completamente aleatoria usando algoritmos de JavaScript
- **Visualización en tiempo real**: La lista se actualiza automáticamente
- **Responsive**: Compatible con dispositivos móviles y desktop
- **Accesibilidad**: Implementa buenas prácticas de accesibilidad web

## 🚀 Demo

Puedes ver una demostración en vivo del proyecto [aquí](enlace-a-tu-demo) *(actualizar con el enlace real)*

## 🛠️ Tecnologías Utilizadas

- **HTML5**: Estructura semántica del contenido
- **CSS3**: Estilos y diseño responsive
- **JavaScript (ES6+)**: Lógica de la aplicación y manipulación del DOM
- **Google Fonts**: Tipografías Inter y Merriweather

## 📦 Instalación

### Requisitos Previos

- Navegador web moderno (Chrome, Firefox, Safari, Edge)
- No se requieren dependencias adicionales

### Pasos de Instalación

1. **Clonar el repositorio**
   ```bash
   git clone https://github.com/VISOSO2403/amigo-secreto-alura.git
   ```

2. **Navegar al directorio del proyecto**
   ```bash
   cd amigo-secreto-alura
   ```

3. **Abrir el archivo index.html**
   - Opción 1: Doble clic en el archivo `index.html`
   - Opción 2: Usar un servidor local (recomendado)

### 🖥️ Ejecutar con Servidor Local

Para una mejor experiencia, se recomienda usar un servidor local:

#### Usando Python (si tienes Python instalado):
```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```

#### Usando Node.js (si tienes Node.js instalado):
```bash
# Instalar http-server globalmente
npm install -g http-server

# Ejecutar servidor
http-server
```

#### Usando Live Server (VS Code):
1. Instala la extensión "Live Server" en VS Code
2. Haz clic derecho en `index.html`
3. Selecciona "Open with Live Server"

Luego abre tu navegador y visita `http://localhost:8000`

## 📁 Estructura del Proyecto

```
amigo-secreto/
│
├── index.html          # Página principal
├── style.css           # Estilos CSS
├── app.js              # Lógica JavaScript
├── assets/             # Recursos multimedia
│   ├── amigo-secreto.png
│   └── play_circle_outline.png
└── README.md           # Documentación
```

## 🎮 Cómo Usar

1. **Agregar participantes:**
   - Escribe el nombre de un participante en el campo de texto
   - Haz clic en el botón "Añadir" o presiona Enter
   - El nombre aparecerá en la lista de participantes

2. **Realizar sorteo:**
   - Asegúrate de tener al menos un participante en la lista
   - Haz clic en el botón "Sortear amigo"
   - El sistema seleccionará aleatoriamente un nombre y lo mostrará

3. **Limpiar y empezar de nuevo:**
   - Recarga la página para empezar un nuevo sorteo

## 🔧 Funcionalidades Técnicas

### JavaScript Functions

- **`agregarAmigo()`**: Valida y agrega nombres al array de participantes
- **`mostrarAmigos()`**: Actualiza la visualización de la lista en el DOM
- **`sortearAmigo()`**: Realiza el sorteo aleatorio y muestra el resultado

### Validaciones Implementadas

- Campos vacíos o nulos
- Lista vacía al momento del sorteo
- Limpieza automática del input después de agregar

## 🐛 Solución de Problemas

### Problema: El botón "Añadir" no funciona
**Solución:** 
- Verifica que JavaScript esté habilitado en tu navegador
- Asegúrate de que no hay errores en la consola del navegador (F12)

### Problema: Los estilos no se cargan correctamente
**Solución:**
- Verifica que el archivo `style.css` esté en la misma carpeta que `index.html`
- Si usas un servidor local, asegúrate de que todos los archivos estén siendo servidos correctamente

### Problema: Las imágenes no aparecen
**Solución:**
- Verifica que la carpeta `assets/` y sus contenidos estén presentes
- Comprueba que las rutas en el HTML coincidan con la ubicación real de los archivos

### Problema: Error "Cannot read property" en la consola
**Solución:**
- Asegúrate de que el archivo `app.js` se carga después del HTML
- Verifica que los IDs en el HTML coincidan con los utilizados en JavaScript

## 🤝 Contribuir

Las contribuciones son bienvenidas. Para contribuir:

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📝 Mejoras Futuras

- [ ] Persistencia de datos en localStorage
- [ ] Función para eliminar participantes individuales
- [ ] Historial de sorteos anteriores
- [ ] Exportar resultados a PDF
- [ ] Modo dark/light theme
- [ ] Animaciones en el sorteo
- [ ] Validación de nombres duplicados
- [ ] Internacionalización (i18n)

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.

## 👥 Autor

**VISOSO2403**
- GitHub: [@VISOSO2403](https://github.com/VISOSO2403)

## 🙏 Agradecimientos

- Proyecto desarrollado como parte del programa educativo de Alura
- Iconos proporcionados por Material Design
- Fuentes tipográficas de Google Fonts

---

⭐ ¡Si te gusta este proyecto, no olvides darle una estrella en GitHub!
