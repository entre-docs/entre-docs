---
outline: deep
---

# Métodos equals y hashCode

`equals` permite comparar dos objetos por su contenido. `hashCode` devuelve un número que las colecciones como `HashSet` usan para ubicar un objeto.

::: info Conceptos Importantes
* **==**: compara si dos variables apuntan al mismo objeto (en primitivos compara el valor).
* **equals**: compara según lo que defina la clase; si no se sobrescribe, hace lo mismo que `==`.
* **hashCode**: dos objetos iguales según `equals` deben devolver el mismo número.
* **toString**: devuelve el texto que se muestra al imprimir un objeto.
:::

## Diferencia entre == y equals

```java
Integer a = 100;
Integer b = 100;
System.out.println(a == b);       // true (Integer de -128 a 127)

Integer c = 128;
Integer d = 128;
System.out.println(c == d);       // false (son dos objetos distintos)
System.out.println(c.equals(d));  // true
```

Las [Clases Wrapper](/java/clases_wrapper) y [String](/java/clase_string) ya traen `equals` implementado, por lo que se comparan con `equals` y no con `==`.

## Sobrescribir equals y hashCode

Ambos métodos se sobrescriben juntos y usan los mismos atributos. En IntelliJ se generan con clic derecho, `Generate`, `equals() and hashCode()`, en VSC con click derecho y `Source Actions`.

```java
@Override
public boolean equals(Object o) {
    if (this == o) return true;       // Es el mismo objeto
    if (o == null || getClass() != o.getClass()) return false; // Nada o de otra clase
    Person person = (Person) o;       // Casting de Object a Person
    return Objects.equals(dni, person.dni);   // No falla si dni es null
}

@Override
public int hashCode() {
    return Objects.hashCode(dni);         // Mismo atributo que equals
}
```

::: warning Cuidado
Si se sobrescribe `equals` sin `hashCode`, un `HashSet` puede guardar dos objetos iguales y `contains` puede devolver `false` para un objeto que sí está.
:::

## Ejemplo de equals y hashCode

**Ejemplo:** dos personas son la misma si tienen el mismo `dni`, aunque sean objetos distintos.

::: code-group
```java [Person.java]
import java.util.Objects;

public class Person {

    private String name;
    private String dni;

    public Person(String name, String dni) {
        this.name = name;
        this.dni = dni;
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (o == null || getClass() != o.getClass()) return false;
        Person person = (Person) o;
        return Objects.equals(dni, person.dni);
    }

    @Override
    public int hashCode() {
        return Objects.hashCode(dni);
    }

    @Override
    public String toString() {
        return "Person{name='" + name + "', dni='" + dni + "'}";
    }
}
```
```java [Main.java]
public class Main {
    public static void main(String[] args) {
        Person person1 = new Person("Maria", "123");
        Person person2 = new Person("Maria", "123");

        System.out.println(person1 == person2);      // Son dos objetos distintos
        System.out.println(person1.equals(person2)); // Tienen el mismo dni
        System.out.println(person1.hashCode() == person2.hashCode());
        System.out.println(person1);                 // Usa toString
    }
}
```
:::

**Salida esperada:**

```log
false
true
true
Person{name='Maria', dni='123'}
```

## Diferencias principales

| | == | equals |
|---|---|---|
| Qué compara | La referencia | El contenido definido en la clase |
| Se puede sobrescribir | No | Sí |
| Con `null` | Funciona | Falla si se llama sobre `null` |
| Uso habitual | Primitivos y [Enum](/java/enum) | Objetos |

::: tip En Resumen
* Los objetos se comparan con `equals`.
* `equals` y `hashCode` se sobrescriben juntos.
* Las colecciones sin duplicados dependen de ambos (ver [HashSet y LinkedHashSet](/java/colecciones/hashset_linkedhashset)).
:::
