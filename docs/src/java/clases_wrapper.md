---
outline: deep
---

# Clases Wrapper

Son clases que envuelven a los datos primitivos para transformarlos en objetos. Tienen un dato primitivo asociado.

| Tipo primitivo | Clase Wrapper |
|--------|--------|
| `int` | `Integer` |
| `double` | `Double` |
| `float` | `Float` |
| `long` | `Long` |
| `boolean` | `Boolean` |
| `char` | `Character` |
| `byte` | `Byte` |
| `short` | `Short` |

::: tip Idea Clave
Los objetos Wrapper se comparan con `equals`, no con `==` (ver [Métodos equals y hashCode](/java/equals_hashcode)).
:::


## Ejemplo de Wrapper

``` java
List<Integer> numeros = new ArrayList<>();

numeros.add(10);
numeros.add(20);
numeros.add(30);
```

## Clases personalizadas

Son clases creadas para representar objetos con atributos y comportamientos propios.

::: code-group
``` java [Persona]
public class Persona {

    private String nombre;
    private int edad;

    public Persona(String nombre, int edad){
        this.nombre = nombre;
        this.edad = edad;
    }

    public String getNombre(){
        return nombre;
    }

    public int getEdad(){
        return edad;
    }
}
```
``` java [Main]
List<Persona> personas = new ArrayList<>();

personas.add(new Persona("Ana", 25));
personas.add(new Persona("Pedro", 30));

```
:::


::: info Diferencia principal
* **Wrapper**: permite almacenar tipos primitivos como objetos

* **Personalizadas**: permite almacenar objetos definidos por nosotros
:::