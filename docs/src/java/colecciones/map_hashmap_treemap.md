---
outline: deep
---

# Map: HashMap y TreeMap

`Map` es una estructura que guarda pares clave-valor. Permite obtener un valor a partir de su clave, como en un diccionario.

::: info Conceptos Importantes
* **Clave única**: no se repite; los valores sí pueden repetirse.
* **put**: agrega un par, o reemplaza el valor si la clave ya existe.
* **No es una Collection**: `Map` no extiende `Collection`, aunque forma parte del framework de colecciones.
:::

## Operaciones principales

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

## Recorrer un Map

`entrySet` devuelve los pares, `keySet` las claves y `values` los valores.

```java
for (Map.Entry<String, Integer> producto : precios.entrySet()) {
    System.out.println(producto.getKey() + " -> " + producto.getValue()); // Imprime: Laptop -> 1100
}
```

::: warning Cuidado
`get` devuelve `null` si la clave no existe. Guardar ese resultado en un `int` produce `NullPointerException`.
:::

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
