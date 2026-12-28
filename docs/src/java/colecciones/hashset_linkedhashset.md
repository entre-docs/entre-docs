---
outline: deep
---

# HashSet y LinkedHashSet

`Set` es una colección que no permite elementos duplicados. `HashSet` y `LinkedHashSet` son dos de sus implementaciones.

::: info Conceptos Importantes
* **HashSet**: no garantiza ningún orden.
* **LinkedHashSet**: mantiene el orden de inserción.
* **Sin posiciones**: no existen `get` ni `set` por índice.
* **Duplicados**: `add` devuelve `false` y no agrega el elemento repetido.
:::

## Operaciones principales

```java
Set<Integer> numbers = new LinkedHashSet<>();

numbers.add(10);   // Agrega y devuelve true
numbers.add(20);
numbers.add(30);
System.out.println(numbers.add(20));   // false (ya existe)

numbers.remove(30);   // Elimina por valor, no por posición
System.out.println(numbers.contains(10)); // true

// No existe actualizar: se elimina y se agrega de nuevo
numbers.remove(10);
numbers.add(15);
System.out.println(numbers);   // [20, 15]
```

## Objetos propios en un Set

Para detectar duplicados, el conjunto primero usa `hashCode` y después `equals`. La clase debe sobrescribir ambos (ver [Métodos equals y hashCode](/java/equals_hashcode)).

```mermaid
flowchart TD
    A["add(objeto)"] --> B{"¿Hay alguno con el mismo hashCode?"}
    B -->|No| C["Se agrega"]
    B -->|Sí| D{"¿equals devuelve true?"}
    D -->|No| C
    D -->|Sí| E["Se ignora: es duplicado"]
```

## Ejemplo de HashSet y LinkedHashSet

**Ejemplo:** los mismos nombres se guardan en los dos conjuntos.

```java
import java.util.HashSet;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Set;

public class Main {
    public static void main(String[] args) {
        List<Integer> data = List.of(10, 20, 30, 40, 50, 10);

        Set<Integer> hashSet = new HashSet<>(data);
        Set<Integer> linkedHashSet = new LinkedHashSet<>(data);

        System.out.println("HashSet: " + hashSet);  // Sin orden garantizado
        System.out.println("LinkedHashSet: " + linkedHashSet); // Orden de inserción
    }
}
```

**Salida esperada:**

```log
HashSet: [50, 20, 40, 10, 30]
LinkedHashSet: [10, 20, 30, 40, 50]
```

## Diferencias principales

| | HashSet | LinkedHashSet |
|---|---|---|
| Orden | No garantizado | Orden de inserción |
| Duplicados | No | No |
| Admite `null` | Uno | Uno |
| Memoria | Menor | Algo mayor |
| Uso habitual | Saber si un elemento está | Quitar repetidos sin perder el orden |

::: warning Cuidado
Un `Set` puede contener `null`. Al recorrerlo, leer un atributo de ese elemento produce `NullPointerException`.
:::

::: tip En Resumen
* `Set` no permite duplicados.
* `LinkedHashSet` se usa cuando el orden importa.
* Para elementos siempre ordenados, ver [TreeSet y Comparable](/java/colecciones/treeset_comparable).
* Para colecciones con orden y duplicados, ver [Tipo de colecciones](/java/colecciones/tipo_colecciones).
:::
