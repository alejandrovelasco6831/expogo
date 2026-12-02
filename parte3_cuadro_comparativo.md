# Parte 3: Cuadro Comparativo Final (Desarrollo Web vs React Native)

**Programa:** Análisis y Desarrollo de Software (ADSO) - SENA  
**Actividad:** "De la Web al Móvil: Creando tu primer Contador de clics"

---

## Mapa de Equivalencias: Desarrollo Web vs React Native (Expo)

| Concepto | Desarrollo Web | React Native (Expo) |
| :--- | :--- | :--- |
| **Estructura visual** | HTML (`<h1>`, `<div>`, `<p>`, `<table>`) | Componentes (`<Text>`, `<View>`, `<ScrollView>`) |
| **Botón de clic** | `<button>` + `onclick` / `addEventListener` | `<TouchableOpacity>` + `onPress` |
| **¿Existe el DOM?** | Sí (Se accede con `document.getElementById`) | No (Se maneja por estado interno `useState`) |
| **Estilos** | CSS tradicional o librerías | Objetos JavaScript (`StyleSheet.create`) |
| **Entorno de ejecución** | Navegadores (Chrome, Edge, Safari) | Dispositivos móviles (Android / iOS) |

---

## Reflexión sobre los Retos (Manipulación del DOM vs Reactividad)

1. **Reto 1 (Reiniciar a cero):**
   - **En la Web (DOM):** Tocó buscar el texto del contador y el `<tbody>` de la tabla con `document.getElementById()`, poner el contador en `0`, quitar manualmente la clase CSS `supera-diez` y vaciar la tabla con `tablaBody.innerHTML = ""`.
   - **En React Native (Expo):** Solo tocó cambiar los estados con `setContador(0)` y `setRegistros([])`. React Native automáticamente volvió a dibujar la pantalla limpia.

2. **Reto 2 (Cambiar color cuando supera los 10 clics):**
   - **En la Web (DOM):** En JavaScript tuvimos que preguntar `if (contador > 10)` y agregar o quitar una clase CSS manualmente (`classList.add` / `classList.remove`) al elemento del DOM.
   - **En React Native (Expo):** Usamos renderizado reactivo directamente en el estilo del `<Text>`: `contador > 10 ? estilos.counterBoxAlerta : null`. Cada vez que `contador` cambia con `useState`, React actualiza el color solo.
