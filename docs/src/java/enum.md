---
outline: deep
---

# Enum

Un `enum` es un tipo especial de clase que define una lista de **valores fijos**, como un menú con opciones cerradas.

Evita errores al escribir un texto a mano (`"rojo"`, `"Rojo"`, `"ROJO"`), porque solo se aceptan los valores definidos.

::: info Conceptos Importantes
* **Valores fijos**: se escriben en mayúsculas y separados por coma.
* **Seguridad de tipo**: una variable de tipo enum solo puede tener uno de sus valores.
* **Es una clase**: puede tener atributos, constructor y métodos.
:::

```mermaid
mindmap
  root((Enum))
    Qué es
      Lista de valores fijos
    Qué puede tener
      Atributos
      Constructor
      Métodos
    Métodos útiles
      values
      valueOf
      ordinal
    Cuándo usarlo
      Opciones que no cambian
```

## Declaración de un Enum

```java
public enum Color {
    RED, BLUE, WHITE, BLACK;
}

public enum VehicleStatus {
    AVAILABLE, IN_MAINTENANCE, SOLD;
}
```

## Uso de un Enum

Se usa como cualquier otro tipo: como atributo, parámetro o variable.

**Ejemplo:** un vehículo con color y estado definidos por enums.

::: code-group
```java [Vehicle.java]
public abstract class Vehicle {

  private String brand;
  private Color color;                 // Solo acepta valores de Color
  private VehicleStatus vehicleStatus; // Solo acepta valores de VehicleStatus

    // ...
}
```
```java [Main.java]
public class Main {
  public static void main(String[] args) {
    
    Vehicle electric = new ElectricCar("Fiat", "Duna", 2025, Color.RED, VehicleStatus.AVAILABLE, 80);
    
    // new ElectricCar("Fiat", "Duna", 2025, "rojo", ...);   // Error: no compila, "rojo" no es un Color
    
    System.out.println("Electrico: " + electric);
  }
}
```
:::

**Salida esperada:**

```log
Electrico: ElectricCar{batteryLevel=80}Vehicle{brand='Fiat', model='Duna', year=2025, color=RED, vehicleStatus=AVAILABLE}
```

## Métodos útiles

| Método | Qué hace | Ejemplo |
|---|---|---|
| `values()` | Devuelve un arreglo con todos los valores | `Color.values()` |
| `valueOf(String)` | Convierte un texto en el valor del enum | `Color.valueOf("RED")` |
| `ordinal()` | Posición del valor (empieza en 0) | `Color.BLUE.ordinal()` devuelve `1` |
| `name()` | Nombre del valor como texto | `Color.RED.name()` devuelve `"RED"` |

```java
for (Color color : Color.values()) {
    System.out.println(color); 
    // Imprime: RED, BLUE, WHITE, BLACK (uno por línea)
}
```

::: tip En Resumen
* Un `enum` es una lista cerrada de valores.
* Se escribe con mayúsculas: `RED`, `IN_MAINTENANCE`.
* Se usa para opciones que no cambian: colores, estados, días de la semana.
:::
