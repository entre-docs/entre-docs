---
outline: deep
---

# Iterator y ListIterator

Un iterador es un objeto que recorre una colección elemento por elemento. Permite modificarla de forma segura durante el recorrido.

::: info Conceptos Importantes
* **Iterator**: recorre hacia adelante y permite eliminar. Está disponible en cualquier `Collection`.
* **ListIterator**: recorre en los dos sentidos y además agrega y reemplaza. Solo existe en las listas.
* **Cursor**: el iterador se ubica entre dos elementos y avanza con cada `next`.
:::

## Modificar una colección con for-each

Eliminar elementos de la colección dentro de un `for-each` suele lanzar `ConcurrentModificationException`.

```java
List<String> nombres = new ArrayList<>(List.of("Ana", "Juan", "Carlos"));

for (String nombre : nombres) {
    nombres.remove(nombre);   // Error: ConcurrentModificationException
}
```

::: warning Cuidado
La excepción no está garantizada. En esta lista, eliminar solo `"Juan"` (el penúltimo) termina el recorrido sin error y deja `"Carlos"` sin revisar.
:::

## Iterator

| Método | Qué hace |
|---|---|
| `hasNext()` | Indica si quedan elementos |
| `next()` | Devuelve el siguiente elemento y avanza |
| `remove()` | Elimina el último elemento devuelto por `next` |

```java
Iterator<String> iterator = nombres.iterator();

while (iterator.hasNext()) {
    String nombre = iterator.next();
    if (nombre.startsWith("A")) {
        iterator.remove();   // Elimina desde el iterador, no desde la lista
    }
}
System.out.println(nombres); // [Juan, Carlos]
```

Llamar a `remove` sin haber llamado antes a `next` lanza `IllegalStateException`.

Cuando solo se necesita eliminar según una condición, `removeIf` hace lo mismo en una línea: `nombres.removeIf(n -> n.startsWith("A"));`

## ListIterator

Además de los métodos de `Iterator`, incluye los siguientes:

| Método | Qué hace |
|---|---|
| `add(e)` | Inserta un elemento en la posición del cursor |
| `set(e)` | Reemplaza el último elemento leído |
| `hasPrevious()` | Indica si hay elementos hacia atrás |
| `previous()` | Devuelve el elemento anterior y retrocede |

## Ejemplo de Iterator y ListIterator

**Ejemplo:** una lista de frutas que se modifica mientras se recorre.

```java
import java.util.ArrayList;
import java.util.Iterator;
import java.util.List;
import java.util.ListIterator;

public class Main {
    public static void main(String[] args) {
        List<String> frutas = new ArrayList<>(List.of("Manzana", "Pera", "Uva"));

        Iterator<String> iterator = frutas.iterator();
        while (iterator.hasNext()) {
            if (iterator.next().equals("Pera")) {
                iterator.remove();
            }
        }
        System.out.println(frutas);

        ListIterator<String> listIterator = frutas.listIterator();
        while (listIterator.hasNext()) {
            String fruta = listIterator.next();
            if (fruta.equals("Manzana")) {
                listIterator.set("Mango");  // Reemplaza el último elemento leído
                listIterator.add("Kiwi");   // Inserta justo después
            }
        }
        System.out.println(frutas);

        // El iterador quedó al final: se puede recorrer hacia atrás
        while (listIterator.hasPrevious()) {
            System.out.println(listIterator.previous());
        }
    }
}
```

**Salida esperada:**

```log
[Manzana, Uva]
[Mango, Kiwi, Uva]
Uva
Kiwi
Mango
```

## Diferencias principales

| | for-each | Iterator | ListIterator |
|---|---|---|---|
| Colecciones | Todas | Todas | Solo `List` |
| Sentido | Adelante | Adelante | Adelante y atrás |
| Eliminar | No | Sí | Sí |
| Agregar y reemplazar | No | No | Sí |

::: tip En Resumen
* `for-each` sirve para leer.
* `Iterator` sirve para eliminar durante el recorrido.
* `ListIterator` sirve para agregar, reemplazar o retroceder en una lista.
* Un [Map](/java/colecciones/map_hashmap_treemap) se recorre a través de `entrySet`, `keySet` o `values`.
:::
