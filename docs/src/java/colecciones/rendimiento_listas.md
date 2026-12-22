---
outline: deep
---

# Rendimiento de ArrayList y LinkedList

Medir el rendimiento permite comparar cuánto tarda cada lista en una misma operación. En Java se mide con `System.nanoTime()`, que devuelve un contador en nanosegundos (1 s = 1.000.000.000 ns).

::: info Conceptos Importantes
* **System.nanoTime()**: contador de alta precisión; solo sirve para restar dos valores y obtener el tiempo transcurrido.
* **Literal con guion bajo**: `100_000` equivale a `100000`; el `_` solo facilita la lectura.
* **Orden de magnitud**: los tiempos cambian en cada ejecución, por lo que se comparan las diferencias grandes, no los valores exactos.
:::

## Cómo medir el tiempo

Se guarda el tiempo antes y después de la operación, y se resta.

```java
long start = System.nanoTime();   // Tiempo de inicio
lista.get(50_000);                // Operación que se mide
long end = System.nanoTime();     // Tiempo de fin
System.out.println("Tiempo: " + (end - start) + " ns");
```

```mermaid
flowchart LR
    A["start = nanoTime()"] --> B["Operación"]
    B --> C["end = nanoTime()"]
    C --> D["Tiempo = end - start"]
```

## Ejemplo de Rendimiento de Listas

**Ejemplo:** se insertan 100.000 números en cada lista y luego se accede y se elimina el elemento del medio.

```java
import java.util.*;

public class ListPerformance {
    public static void main(String[] args) {
        // Se declaran con el tipo List para probar lo mismo en ambas
        List<Integer> arrayList = new ArrayList<>();
        List<Integer> linkedList = new LinkedList<>();

        int elements = 100_000; // Más fácil de leer con guion bajo

        // Inserción
        long start = System.nanoTime();
        for (int i = 0; i < elements; i++) {
            arrayList.add(i);
        }
        long end = System.nanoTime();
        System.out.println("ArrayList insertion time: " + (end - start) + " ns");

        start = System.nanoTime();
        for (int i = 0; i < elements; i++) {
            linkedList.add(i);
        }
        end = System.nanoTime();
        System.out.println("LinkedList insertion time: " + (end - start) + " ns");

        // Acceso al elemento del medio
        start = System.nanoTime();
        arrayList.get(elements / 2);
        end = System.nanoTime();
        System.out.println("ArrayList access time: " + (end - start) + " ns");

        start = System.nanoTime();
        linkedList.get(elements / 2);
        end = System.nanoTime();
        System.out.println("LinkedList access time: " + (end - start) + " ns");

        // Eliminación del elemento del medio
        start = System.nanoTime();
        arrayList.remove(elements / 2);
        end = System.nanoTime();
        System.out.println("ArrayList removal time: " + (end - start) + " ns");

        start = System.nanoTime();
        linkedList.remove(elements / 2);
        end = System.nanoTime();
        System.out.println("LinkedList removal time: " + (end - start) + " ns");
    }
}
```

**Salida esperada** (los valores varían en cada ejecución):

```log
ArrayList insertion time: 32604988 ns
LinkedList insertion time: 37405574 ns
ArrayList access time: 46488 ns
LinkedList access time: 2325337 ns
ArrayList removal time: 117438 ns
LinkedList removal time: 2165704 ns
```

## Por qué LinkedList es más lenta aquí

`ArrayList` guarda los elementos en un arreglo, por lo que `get(50000)` salta directo a esa posición. `LinkedList` guarda nodos enlazados, por lo que debe recorrer unos 50.000 nodos para llegar al del medio.

La eliminación por índice tiene el mismo problema en `LinkedList`: primero hay que llegar al nodo y recién después cambiar sus referencias.

## Diferencias principales

| | ArrayList | LinkedList |
|---|---|---|
| Insertar 100.000 al final | Rápido | Rápido (mismo orden de tiempo) |
| Acceder al elemento del medio | Muy rápido | Lento (recorre los nodos) |
| Eliminar por índice en el medio | Rápido | Lento (recorre los nodos) |
| Insertar o eliminar en los extremos | Lento al inicio (desplaza elementos) | Rápido (`addFirst`, `removeFirst`) |

::: warning Cuidado
Este programa no mide las operaciones en los extremos, donde `LinkedList` sí tiene ventaja. Además, una medición única es solo una referencia: la JVM, el equipo y el momento de la ejecución modifican los tiempos.
:::

::: tip En Resumen
* `System.nanoTime()` se usa restando `end - start`; su valor por sí solo no significa nada.
* Con acceso por índice, `ArrayList` gana por mucho; para detalles de ambas listas ver [Tipo de colecciones](/java/colecciones/tipo_colecciones).
* Declarar las variables como `List` permite cambiar de implementación sin tocar el resto del código (ver [Polimorfismo](/java/polimorfismo)).
:::
