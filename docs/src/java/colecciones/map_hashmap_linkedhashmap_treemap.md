---
outline: deep
---

# Map: HashMap y TreeMap

## Map

`Map` es una estructura que guarda pares clave-valor. Permite obtener un valor a partir de su clave, como en un diccionario.

::: info Conceptos Importantes
* **Clave única**: no se repite; los valores sí pueden repetirse.
* **put**: agrega un par, o reemplaza el valor si la clave ya existe.
* **No es una Collection**: `Map` no extiende `Collection`, aunque forma parte del framework de colecciones.
:::

### Operaciones principales

```java
Map<String, Integer> precios = new HashMap<>();

System.out.println(precios.put("Laptop", 1200)); // null: la clave es nueva
System.out.println(precios.put("Laptop", 1100)); // 1200: devuelve el valor anterior
precios.put("Tablet", 1500);

System.out.println(precios.get("Laptop"));            // 1100
System.out.println(precios.get("Mouse"));             // null: no existe
System.out.println(precios.getOrDefault("Mouse", 0)); // 0
System.out.println(precios.containsKey("Tablet"));    // true
System.out.println(precios.remove("Tablet"));         // 1500
System.out.println(precios.size());                   // 1
```

### Recorrer un Map

`entrySet` devuelve los pares, `keySet` las claves y `values` los valores.

```java
for (Map.Entry<String, Integer> producto : precios.entrySet()) {
    System.out.println(producto.getKey() + " -> " + producto.getValue()); // Imprime: Laptop -> 1100
}
```

::: warning Cuidado
`get` devuelve `null` si la clave no existe. Guardar ese resultado en un `int` produce `NullPointerException`.
:::


## HashMap

Almacena pares clave-valor sin garantizar un orden específico.

``` java
Map<Integer, String> personas = new HashMap<>();

personas.put(1, "Ana");
personas.put(2, "Pedro");
personas.put(3, "Luis");

System.out.println(personas.get(1));
// Ana
```

Si se agrega nuevamente una clave existente, su valor será reemplazado.


## LinkedMap

Similar a `HashMap`, pero conserva el orden de inserción de las claves.

``` java
Map<Integer, String> personas = new LinkedHashMap<>();

personas.put(1, "Ana");
personas.put(2, "Pedro");
personas.put(3, "Luis");
```

Al recorrer el mapa, se mantiene el orden de inserción de los elementos.


## TreeMap

Almacena los pares clave-valor ordenando las claves según su orden natural o un Comparator.

``` java
Map<Integer, String> personas = new TreeMap<>();

personas.put(3, "Luis");
personas.put(1, "Ana");
personas.put(2, "Pedro");

System.out.println(personas);
// {1=Ana, 2=Pedro, 3=Luis}
```


## Ejemplo de HashMap, LinkedHashMap y TreeMap

**Ejemplo:** los mismos productos se guardan en tres mapas.

```java
import java.util.HashMap;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.TreeMap;

public class Main {
    public static void main(String[] args) {
        Map<String, Integer> hashMap = new HashMap<>();
        Map<String, Integer> linkedHashMap = new LinkedHashMap<>();
        Map<String, Integer> treeMap = new TreeMap<>();

        for (Map<String, Integer> precios : List.of(hashMap, linkedHashMap, treeMap)) {
            precios.put("Laptop", 1200);
            precios.put("Smartphone", 1000);
            precios.put("Tablet", 1500);
            precios.put("Mouse", 25);
        }

        System.out.println("HashMap: " + hashMap);             // Sin orden garantizado
        System.out.println("LinkedHashMap: " + linkedHashMap); // Orden de inserción
        System.out.println("TreeMap: " + treeMap);             // Ordenado por clave
    }
}
```

**Salida esperada:**

```log
HashMap: {Laptop=1200, Mouse=25, Tablet=1500, Smartphone=1000}
LinkedHashMap: {Laptop=1200, Smartphone=1000, Tablet=1500, Mouse=25}
TreeMap: {Laptop=1200, Mouse=25, Smartphone=1000, Tablet=1500}
```

## Objetos propios en un Map

Un objeto propio puede ser el **valor** o la **clave**. Como valor no necesita nada especial. Como clave, la clase debe permitir que el mapa la reconozca:

| Mapa | La clave necesita |
|---|---|
| `HashMap` y `LinkedHashMap` | [equals y hashCode](/java/equals_hashcode) |
| `TreeMap` | [Comparable](/java/colecciones/treeset_comparable#comparable-y-compareto) |

**Ejemplo:** precios de productos, con el producto como clave y ordenados por `id`.

::: code-group
```java [Producto.java]
public class Producto implements Comparable<Producto> {

    private int id;
    private String nombre;

    public Producto(int id, String nombre) {
        this.id = id;
        this.nombre = nombre;
    }

    // TreeMap ordena y busca las claves con este método
    @Override
    public int compareTo(Producto otro) {
        return Integer.compare(this.id, otro.id);
    }

    @Override
    public String toString() {
        return nombre + " (" + id + ")";
    }
}
```
```java [Main.java]
import java.util.Map;
import java.util.TreeMap;

public class Main {
    public static void main(String[] args) {
        Map<Producto, Double> precios = new TreeMap<>();

        precios.put(new Producto(193, "Tablet"), 1500.0);
        precios.put(new Producto(191, "Laptop"), 1000.0);
        System.out.println(precios);

        // Otro objeto con el mismo id es la misma clave: se reemplaza el valor
        precios.put(new Producto(193, "Tablet"), 5000.0);

        System.out.println(precios.get(new Producto(193, "Tablet")));
        System.out.println(precios);
    }
}
```
:::

**Salida esperada:**

```log
{Laptop (191)=1000.0, Tablet (193)=1500.0}
5000.0
{Laptop (191)=1000.0, Tablet (193)=5000.0}
```

## Diferencias principales

| | HashMap | LinkedHashMap | TreeMap |
|---|---|---|---|
| Orden de las claves | No garantizado | De inserción | De menor a mayor |
| Clave `null` | Una | Una | No |
| Velocidad de búsqueda | Más rápida | Más rápida | Algo menor |
| Uso habitual | Buscar por clave | Conservar el orden | Mostrar ordenado |

::: tip Idea Clave
Las claves de un `HashMap` usan [hashCode y equals](/java/equals_hashcode). Las de un `TreeMap` usan [compareTo](/java/colecciones/treeset_comparable#comparable-y-compareto).
:::

::: tip En Resumen
* `Map` relaciona cada clave con un valor.
* `put` sirve para agregar y para actualizar.
* `TreeMap` ordena por clave, no por valor.
:::
