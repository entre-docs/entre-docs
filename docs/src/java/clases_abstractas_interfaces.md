---
outline: deep
---

# Clases abstractas, anónimas e Interfaces

## Clases abstractas

Una clase abstracta **no se puede instanciar** (`new ClaseAbstracta()`), pero sirve como un modelo o plantilla base para otras clases.

Las clases abstractas funcionan como modelos para las clases que heredan de ellas, establecen una plantilla que las subclases deben seguir al implementar los métodos abstractos definidos.

Cuándo se usa una clase abstracta:

- Cuando varias clases comparten lógica o atributos en común.
- Cuando se quiere forzar que las subclases implementen ciertos métodos obligatorios.
- Cuando se quiere evitar duplicar código entre clases relacionadas.


|¿Permite..?|Clases Abstractas|Interfaces|
|---------|---------|-------|
|Instanciar con `new`|no|no|
|Herencia múltiple|no|si|
|Métodos con cuerpo|si|solo `default` y `static`|
|Atributos|si|atributos públicos, estáticos y final|


## Ejemplo Clase abstracta e Interfaces

Un `Vehicle` genérico no existe en la calle, por eso es una clase abstracta. Las capacidades que no tienen todos los vehículos, como cargar batería, se definen con interfaces.

```mermaid
classDiagram
    class Vehicle {
        <<abstract>>
        +drive()* void
        +stop() void
    }
    class Electric {
        <<interface>>
        +chargeBattery() void
    }
    class SelfDriving {
        <<interface>>
        +activateAutopilot() void
    }
    class ElectricCar
    Vehicle <|-- ElectricCar : extends
    Electric <|.. ElectricCar : implements
    SelfDriving <|.. ElectricCar : implements
```

::: code-group
```java [Vehicle.java]
public abstract class Vehicle {

    private String brand;
    private String model;
    private int year;

    // Método con código: las hijas lo heredan tal cual
    public void stop() {
        System.out.println("El vehiculo está detenido");
    }

    // Método sin código: cada hija debe implementarlo
    public abstract void drive();
}
```
```java [Electric.java]
public interface Electric {
    int MAX_BATTERY_CAPACITY = 100;   // Constante: public, static y final
    void chargeBattery();
}
```
```java [SelfDriving.java]
public interface SelfDriving {
    void activateAutopilot();
}
```
```java [ElectricCar.java]
// Una sola clase con extends, pero varias interfaces con implements
public class ElectricCar extends Vehicle implements Electric, SelfDriving {

    private int batteryLevel;

    @Override
    public void drive() {
        System.out.println("El auto electrico está en marcha");
    }

    @Override
    public void chargeBattery() {
        batteryLevel = MAX_BATTERY_CAPACITY;
        System.out.println("La bateria está cargada al " + batteryLevel + "%");
    }

    @Override
    public void activateAutopilot() {
        System.out.println("Modo piloto automático activado");
    }
}
```
:::

**Ejemplo:** crear objetos a partir de la clase abstracta y de su clase hija.

```java
Vehicle v = new Vehicle("Fiat", "Duna", 2000); // Error: Vehicle es abstracta
Vehicle e = new ElectricCar("Fiat", "Duna", 2025, 80);
```

::: tip Idea Clave
* **Clase abstracta**: se usa cuando las clases son "un tipo de" algo y comparten datos o código (`ElectricCar` **es un** `Vehicle`).
* **Interfaz**: se usa para una capacidad que puede sumarse a clases que no se parecen entre sí (`ElectricCar` **puede** cargar batería).
:::


## Clases anónimas

Es una clase **sin nombre** que se declara e instancia en una sola línea.

Generalmente se usa para sobreescribir métodos de una interface o de una clase abstracta cuando se necesita **una sola vez**, sin crear un archivo nuevo.

* No tiene constructor propio.
* Puede extender una clase **o** implementar una interface (no las dos a la vez).

```java
Vehicle vehicle = new Vehicle("Fiat", "Duna", 2000) {
    @Override
    public void drive() {     // Implementa el método abstracto aquí mismo
        System.out.println("Estoy Conduciendo en el Main");
    }
};

vehicle.drive();   // Imprime: Estoy Conduciendo en el Main
```

Aunque `Vehicle` es abstracta, esto compila: no se está creando un `Vehicle`, sino una subclase sin nombre que lo implementa.


::: tip En Resumen
* **Clase abstracta**: plantilla que no se instancia y obliga a las hijas a implementar métodos.
* **Interface**: contrato; una clase puede implementar varias.
* **Clase anónima**: clase sin nombre, usada una sola vez.
* **Enum**: lista cerrada de valores, ver [Enum](/java/enum).
:::
