---
outline: deep
---


# Herencia vs Composición

Son dos formas de relacionar clases y reutilizar código en Java.

## Herencia (ES UN)

Permite que una clase herede atributos y métodos de otra clase mediante `extends`.

**Ejemplo:** Un automóvil, una motocicleta y una bicicleta son vehículos.

```java
class Vehicle { }

class Car extends Vehicle { }

class Motorcycle extends Vehicle { }

class Bicycle extends Vehicle { }
```

Las tres clases heredan de `Vehicle` porque todas son tipos de vehículos.

## Composición (TIENE UN)

Permite que una clase contenga objetos de otras clases para utilizar sus funcionalidades.

**Ejemplo:** Un automóvil y una motocicleta tienen un motor, pero una bicicleta tradicional no.

```java
class Engine {
    void start() {
        System.out.println("Motor encendido");
    }
}

class Car extends Vehicle {
    Engine engine;

    Car() {
        this.engine = new Engine();
    }
}

class Motorcycle extends Vehicle {
    Engine engine;

    Motorcycle() {
        this.engine = new Engine();
    }
}
```

`Car` y `Motorcycle` tienen un objeto de tipo `Engine`, por lo que pueden utilizar su método `start()`.

## Diferencias principales

| Herencia | Composición |
|---|---|
| Relación ES UN (IS-A). | Relación TIENE UN (HAS-A). |
| Utiliza `extends`. | Utiliza objetos como atributos. |
| Hereda atributos y métodos. | Utiliza funcionalidades de otros objetos. |
| Ejemplo: Car es un Vehicle. | Ejemplo: Car tiene un Engine. |


::: tip En Resumen
La herencia permite especializar una clase, mientras que la composición permite construir una clase utilizando objetos de otras clases. Ambos conceptos pueden utilizarse juntos.
:::