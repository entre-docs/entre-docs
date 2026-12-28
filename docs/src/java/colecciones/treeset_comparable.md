---
outline: deep
---

# TreeSet y Comparable

`TreeSet` es un `Set` que mantiene sus elementos ordenados. `Comparable` es la interfaz con la que una clase define ese orden.

::: info Conceptos Importantes
* **Orden automático**: cada elemento se ubica en su lugar al agregarlo.
* **Sin duplicados**: dos elementos son el mismo si `compareTo` devuelve `0`.
* **Sin posiciones**: no existen `get` ni `set` por índice.
* **Sin null**: con el orden natural, `add(null)` lanza `NullPointerException`.
:::

## Orden con clases Wrapper y String

Las [Clases Wrapper](/java/clases_wrapper) y [String](/java/clase_string) ya implementan `Comparable`, por lo que se ordenan sin escribir nada.

```java
Set<Integer> numbers = new TreeSet<>();

numbers.add(10);
numbers.add(5);
numbers.add(1);
numbers.add(3);
numbers.add(3);   // No se agrega: ya existe

System.out.println(numbers); // [1, 3, 5, 10]
```

## Comparable y compareTo

`compareTo` compara el objeto actual con otro y devuelve un número:

| Resultado | Significado |
|---|---|
| Negativo | El objeto actual va antes |
| Cero | Ocupan el mismo lugar (duplicado) |
| Positivo | El objeto actual va después |

Una clase propia debe implementar `Comparable` para guardarse en un `TreeSet`. Si no lo hace, `add` lanza `ClassCastException`.

## Ejemplo de TreeSet con clases propias

**Ejemplo:** las personas se ordenan por `dni`.

::: code-group
```java [Persona.java]
public class Persona implements Comparable<Persona> {

    private String nombre;
    private String dni;

    public Persona(String nombre, String dni) {
        this.nombre = nombre;
        this.dni = dni;
    }

    // Define el orden y también cuándo dos personas son duplicadas
    @Override
    public int compareTo(Persona otra) {
        return this.dni.compareTo(otra.dni);
    }

    @Override
    public String toString() {
        return nombre + " (" + dni + ")";
    }
}
```
```java [Main.java]
import java.util.Set;
import java.util.TreeSet;

public class Main {
    public static void main(String[] args) {
        Set<Persona> personas = new TreeSet<>();

        personas.add(new Persona("Maria", "123"));
        personas.add(new Persona("Ana", "456"));
        personas.add(new Persona("Luis", "1234"));

        System.out.println(personas);
        System.out.println(personas.add(new Persona("Pedro", "123")));    // dni repetido
        System.out.println(personas.contains(new Persona("Ana", "456"))); // Busca por dni
    }
}
```
:::

**Salida esperada:**

```log
[Maria (123), Luis (1234), Ana (456)]
false
true
```

::: warning Cuidado
El `dni` es un `String`, así que se ordena como texto, carácter por carácter: `"1234"` va antes que `"456"`.
:::

::: tip Idea Clave
`TreeSet` no usa `equals` ni `hashCode` para detectar duplicados, sino `compareTo`. Conviene que `compareTo` y [equals](/java/equals_hashcode) usen los mismos atributos.
:::

## Diferencias principales

| | HashSet | LinkedHashSet | TreeSet |
|---|---|---|---|
| Orden | No garantizado | De inserción | De menor a mayor |
| Detecta duplicados con | `hashCode` y `equals` | `hashCode` y `equals` | `compareTo` |
| Admite `null` | Uno | Uno | No |
| Velocidad de búsqueda | Más rápida | Más rápida | Algo menor |

::: tip En Resumen
* `TreeSet` se usa cuando los elementos deben estar siempre ordenados.
* Las clases propias necesitan implementar `Comparable`.
* Para conjuntos sin orden o en orden de inserción, ver [HashSet y LinkedHashSet](/java/colecciones/hashset_linkedhashset).
:::
