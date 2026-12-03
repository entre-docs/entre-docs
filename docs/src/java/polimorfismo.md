---
outline: deep
---

# Polimorfismo

El polimorfismo permite que diferentes objetos puedan responder de distintas maneras ante una misma llamada a un método, dependiendo de su implementación.


::: info
* **Sobrecarga (Overloading)**: mismo nombre de método, diferentes parámetros.

* **Sobreescritura (Overriding)**: una clase hija redefine un método heredado.

* **Inclusión**: una referencia de tipo padre puede apuntar a un objeto de una clase hija.
:::

## Polimorfismo por sobrecarga (Overloading)

Permite crear varios métodos con el mismo nombre, pero con diferentes parámetros (cantidad o tipo).

Se resuelve en tiempo de compilación.

## Polimorfismo por sobreescritura (Overriding)

Ocurre cuando una clase hija redefine un método heredado de su clase padre, proporcionando su propia implementación.

Se resuelve en tiempo de ejecución.



## Ejemplo de Polimorfismo

Imaginemos una granja con diferentes animales, como vacas y gallinas. Cada uno puede hacer un sonido diferente.

Utilizaremos la clase Animal como clase padre y Vaca y Gallina como clases hijas.

::: code-group
```java [Animal.java]
class Animal {

    public void hacerSonido() {
        System.out.println("El animal hace un sonido.");
    }

    // Sobrecarga
    public void hacerSonido(int volumen) {
        System.out.println("Sonido con volumen: " + volumen);
    }
}
```
```java [Vaca.java]
class Vaca extends Animal {

    @Override
    public void hacerSonido() {
        System.out.println("La vaca dice: ¡Muu!");
    }

    @Override
    public void hacerSonido(int volumen) {
        System.out.println("La vaca hace un sonido de volumen " + volumen + ": ¡Muu!");
    }
}
```
```java [Gallina.java]
class Gallina extends Animal {

    @Override
    public void hacerSonido() {
        System.out.println("La gallina dice: ¡Cocó!");
    }

    @Override
    public void hacerSonido(int volumen) {
        System.out.println("La gallina hace un sonido de volumen " + volumen + ": ¡Cocó!");
    }
}
```
``` java [Granja.java]
public class Granja {

    public static void main(String[] args) {

        Animal animal1 = new Vaca();
        Animal animal2 = new Gallina();

        // Sobreescritura
        animal1.hacerSonido();
        animal2.hacerSonido();

        // Sobrecarga
        animal1.hacerSonido(5);
        animal2.hacerSonido(3);
    }
}

```
:::

**Salida esperada:**

```log
La vaca dice: ¡Muu!
La gallina dice: ¡Cocó!
La vaca hace un sonido de volumen 5: ¡Muu!
La gallina hace un sonido de volumen 3: ¡Cocó!
```



## Polimorfismo por inclusión

Permite que una variable de tipo padre pueda hacer referencia a un objeto de cualquiera de sus clases hijas.

:::code-group
``` java [Vehicle]
public class Vehicle {

    public void start() {
        System.out.println("El vehículo ha arrancado");
    }
}
```
``` java [Car]
public class Car extends Vehicle {

    @Override
    public void start() {
        System.out.println("El automóvil ha arrancado");
    }
}
```
``` java [Motorcycle]
public class Motorcycle extends Vehicle {

    @Override
    public void start() {
        System.out.println("La motocicleta ha arrancado");
    }
}
```
``` java [Main]
public class Main {

    public static void main(String[] args) {

        Vehicle myCar = new Car();
        Vehicle myMoto = new Motorcycle();

        myCar.start();
        myMoto.start();
    }
}
// El automóvil ha arrancado
// La motocicleta ha arrancado
```
:::


Aunque las variables myCar y myMoto son de tipo `Vehicle`, cada una hace referencia a un objeto diferente: `Car` y `Motorcycle`.

Cuando llamamos al método `start()`, Java ejecuta la implementación sobrescrita correspondiente al objeto real.

Esto permite trabajar con diferentes tipos de objetos utilizando una referencia común.


## Casting (conversión de tipo)

El casting permite convertir una referencia de tipo padre a un tipo de clase hija para acceder a sus métodos específicos. Antes de realizarlo, podemos utilizar `instanceof` para comprobar si el objeto pertenece a esa clase.


```java
if (myCar instanceof Car) {
    ((Car) myCar).setDoors(5); // [!code ++]
}

if (myMoto instanceof Motorcycle) {
    ((Motorcycle) myMoto).popWheelie(); // [!code ++]
}
```

**Importante:** el casting debe coincidir con el tipo real del objeto. De lo contrario, se produce un error `ClassCastException`.

## Resumen

| Concepto | Característica |
|---|---|
| Sobrecarga | Mismo nombre, diferentes parámetros. |
| Sobreescritura | La clase hija redefine un método heredado. |
| Inclusión | Una referencia padre apunta a un objeto hijo. |
| Casting | Permite acceder a funcionalidades específicas de la clase hija. |



<!-- ---
outline: deep
---

# Polimorfismo

El polimorfismo en Java es un concepto fundamental de la programación orientada a objetos (POO) que permite que una misma interfaz o método pueda ser utilizado para diferentes tipos de objetos. En otras palabras, el polimorfismo permite que una misma acción se ejecute de maneras diferentes, dependiendo del tipo de objeto que la invoque.


Imaginemos que tenemos una granja con diferentes tipos de animales, como vacas y gallinas. Vamos a definir una clase base **Animal** con un método **hacerSonido()**, y luego vamos a extenderla con clases concretas como **Vaca** y **Gallina**. Además, vamos a utilizar sobrecarga y sobrescritura de métodos.


::: code-group
```java [class.Animal]
// Clase base Animal
class Animal {
    // Método para hacer un sonido, este será sobrescrito por las subclases
    public void hacerSonido() {
        System.out.println("El animal hace un sonido.");
    }
    
    // Sobrecarga de método: método para hacer un sonido con el volumen especificado
    public void hacerSonido(int volumen) {
        System.out.println("El animal hace un sonido de volumen " + volumen);
    }
}
```

```java [class.Vaca]
// Subclase Vaca que sobrescribe el método hacerSonido()
class Vaca extends Animal {
    @Override
    public void hacerSonido() {
        System.out.println("La vaca dice: ¡Muu!");
    }

    // Sobrecarga del método hacerSonido() para la vaca con volumen
    @Override
    public void hacerSonido(int volumen) {
        System.out.println("La vaca hace un sonido de volumen " + volumen + ": ¡Muu!");
    }
}
```

```java [class.Gallina]
// Subclase Gallina que sobrescribe el método hacerSonido()
class Gallina extends Animal {
    @Override
    public void hacerSonido() {
        System.out.println("La gallina dice: ¡Coc!"); 
    }

    // Sobrecarga del método hacerSonido() para la gallina con volumen
    @Override
    public void hacerSonido(int volumen) {
        System.out.println("La gallina hace un sonido de volumen " + volumen + ": ¡Coc!");
    }
}
```

```java [class.Granja]
public class Granja {
    public static void main(String[] args) {
        // Polimorfismo en tiempo de ejecución (sobre escritura)
        Animal animal1 = new Vaca();  // La referencia es de tipo Animal, pero el objeto es de tipo Vaca
        Animal animal2 = new Gallina();  // La referencia es de tipo Animal, pero el objeto es de tipo Gallina
        
        animal1.hacerSonido();  // Imprime: La vaca dice: ¡Muu!
        animal2.hacerSonido();  // Imprime: La gallina dice: ¡Cloc!
        
        // Polimorfismo en tiempo de compilación (sobrecarga)
        animal1.hacerSonido(5);  // Imprime: La vaca hace un sonido de volumen 5: ¡Muu!
        animal2.hacerSonido(3);  // Imprime: La gallina hace un sonido de volumen 3: ¡Cloc!
    }
}
```
:::


* Salida Esperada de la clase **Granja**:

```log
La vaca dice: ¡Muu!
La gallina dice: ¡Cloc!
La vaca hace un sonido de volumen 5: ¡Muu!
La gallina hace un sonido de volumen 3: ¡Coc!
``` -->