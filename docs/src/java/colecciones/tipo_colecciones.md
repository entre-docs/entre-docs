---
outline: deep
---

# Tipo de Colecciones

## List

Elementos en una secuencia particular que mantienen un orden y permite duplicado. Existen: ArrayList, Vector y LinkedList.

La interfaz `List` permite almacenar elementos en una colección ordenada según su posición (índice).

- Permite elementos duplicados
- Mantiene el orden de inserción
- Permite acceder a los elementos mediante índices
- Puede almacenar objetos Wrapper o personalizados


### ArrayList

Utiliza un arreglo dinámico para almacenar elementos. Es recomendable cuando se necesita acceder frecuentemente a elementos mediante su índice.

```java
import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        // Crear un ArrayList
        List<String> nombres = new ArrayList<>();
        
        // Agregar elementos
        nombres.add("Juan");
        nombres.add("María");
        nombres.add("Pedro");
        System.out.println("Lista: " + nombres);  // [Juan, María, Pedro]
    }
}
```

### Métodos de los ArrayList


### add

Agrega un elemento al final del ArrayList. Con un índice, lo inserta en esa posición y desplaza los demás.

```java
nombres.add("Pedro"); // Agrega "Pedro" al final
nombres.add(1, "Ana"); // Agrega "Ana" en la posición 1
System.out.println(nombres); // Output: [Juan, Ana, María, Pedro]
```

### clear

Elimina todos los elementos del ArrayList.

```java
nombres.clear();
System.out.println("Lista después de clear(): " + nombres);
// Output: Lista después de clear(): []
```

### contains

Devuelve true si el ArrayList contiene el elemento especificado, en caso contrario, devuelve false.

```java
boolean contiene = nombres.contains("Juan");
System.out.println("¿La lista contiene a 'Juan'?: " + contiene);
// Output: ¿La lista contiene a 'Juan'?: true
```

### get

Devuelve el elemento en el índice especificado.

```java
nombres.add(1, "Ana"); // Agrega "Ana" en la posición 1
System.out.println(nombres); // Output: [Juan, Ana, María, Pedro]
```


### remove

Elimina la primera ocurrencia del valor especificado o del elemento en el subíndice especificado.

```java
nombres.remove(1); // Elimina "Ana"
nombres.remove("Pedro"); // Elimina "Pedro"
System.out.println(nombres); // Output: [Juan, María]
```

### set

Reemplaza el elemento en el índice especificado y devuelve el valor anterior.

```java
String anterior = nombres.set(0, "Marcelo");
System.out.println(anterior); // Output: Juan
System.out.println(nombres);  // Output: [Marcelo, María]
```

### size

Devuelve el número de elementos almacenados en el ArrayList.

```java
int size = nombres.size();
System.out.println("Tamaño de la lista: " + size);
// Output: Tamaño de la lista: 2
```

### indexOf

Devuelve el índice de la primera ocurrencia del elemento especificado en el ArrayList.

```java
import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<String> nombres = new ArrayList<>();
        nombres.add("Juan");
        nombres.add("Ana");
        nombres.add("Pedro");
        nombres.add("Ana"); // "Ana" se repite

        // Buscar el índice de la primera aparición de "Ana"
        int indiceAna = nombres.indexOf("Ana");
        System.out.println("El índice de la primera aparición de 'Ana': " + indiceAna); // Output: 1

        // Buscar el índice de un elemento que no está en la lista
        int indiceMaria = nombres.indexOf("María");
        System.out.println("El índice de 'María' (no está en la lista): " + indiceMaria); // Output: -1
    }
}
```


## LinkedList

Es una lista donde cada elemento (nodo) guarda una referencia al anterior y al siguiente. Permite insertar y eliminar en los extremos de forma rápida, y además de `List` implementa `Deque`.

Utiliza una estructura de nodos enlazados.

Es útil cuando se necesita realizar inserciones y eliminaciones frecuentes en distintas posiciones de la lista.


```mermaid
flowchart LR
    A["Londres"] <--> B["Santiago"] <--> C["Paris"] <--> D["Berlin"]
```

**Ejemplo:** una lista de ciudades con los métodos de `List` y los propios de `LinkedList`.

```java
import java.util.LinkedList;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<String> ciudades = new LinkedList<>();

        // Métodos comunes de List
        ciudades.add("Santiago");
        ciudades.add("Paris");
        ciudades.add("New York");

        // Casting a LinkedList: obligatorio antes de JDK 21, opcional desde JDK 21
        ((LinkedList<String>) ciudades).addFirst("Londres");
        ((LinkedList<String>) ciudades).addLast("Berlin");

        System.out.println(ciudades.get(2)); // Imprime: Paris
        System.out.println(ciudades);        // Imprime: [Londres, Santiago, Paris, New York, Berlin]

        System.out.println(ciudades.set(2, "Madrid")); // Imprime: Paris (valor anterior)
        System.out.println(ciudades.remove("Paris"));  // Imprime: false (ya fue reemplazado)

        // Elimina el primero y el último
        ((LinkedList<String>) ciudades).removeFirst();
        ((LinkedList<String>) ciudades).removeLast();

        for (String ciudad : ciudades) {
            System.out.println("- " + ciudad);
        }
    }
}
```

**Salida esperada:**

```log
Paris
[Londres, Santiago, Paris, New York, Berlin]
Paris
false
- Santiago
- Madrid
- New York
```

### Métodos propios de LinkedList

* **addFirst(e)**: agrega al principio.
* **addLast(e)**: agrega al final.
* **removeFirst()**: elimina y devuelve el primer elemento.
* **removeLast()**: elimina y devuelve el último elemento.

Desde JDK 21 estos métodos también están en la interfaz `List`, por lo que se pueden llamar sin casting. En JDK 17 o anterior, si la variable se declara como `List`, hay que hacer casting a `LinkedList` (ver [Casting](/java/polimorfismo#casting-conversion-de-tipo)).

::: warning Cuidado
`remove(Object)` devuelve `false` si el elemento no está en la lista. En el ejemplo, `set(2, "Madrid")` ya reemplazó `"Paris"`, por lo que `remove("Paris")` no encuentra nada.
:::

### ArrayList vs LinkedList

| | ArrayList | LinkedList |
|---|---|---|
| Estructura interna | Arreglo dinámico | Nodos enlazados |
| Acceso por índice (`get`) | Rápido | Lento (recorre los nodos) |
| Insertar/eliminar al inicio o al medio | Lento (desplaza elementos) | Rápido (cambia referencias) |
| `addFirst`, `removeFirst` y similares | Desde JDK 21 (lentos al inicio) | Sí (rápidos) |
| Uso habitual | Leer mucho por posición | Insertar y eliminar con frecuencia en los extremos |

::: tip En Resumen
* **ArrayList** y **LinkedList** implementan `List`: mantienen el orden y permiten duplicados.
* Se declaran como `List<String>` para cambiar de implementación sin tocar el resto del código.
* `set` reemplaza y devuelve el valor anterior; `remove(Object)` devuelve `boolean` y `remove(int)` devuelve el elemento eliminado.
* Para ver la diferencia de tiempos entre ambas, ver [Rendimiento de ArrayList y LinkedList](/java/colecciones/rendimiento_listas).
* Para eliminar o modificar elementos durante un recorrido, ver [Iterator y ListIterator](/java/colecciones/iteradores).
:::


## Set

La interfaz `Set` no admite elementos duplicados ni utiliza índices.

Puede almacenar Wrapper o clases personalizadas.

Las más usadas son `HashSet`, sin orden garantizado, y `LinkedHashSet`, que mantiene el orden de inserción (ver [HashSet y LinkedHashSet](/java/colecciones/hashset_linkedhashset)). `TreeSet` mantiene los elementos ordenados (ver [TreeSet y Comparable](/java/colecciones/treeset_comparable)).


## Map

Un grupo de pares objeto clave-valor, que no permite duplicados en sus claves.

Existen: HashMap, Hashtable, LinkedHashMap y TreeMap (ver [Map: HashMap y TreeMap](/java/colecciones/map_hashmap_treemap)).

