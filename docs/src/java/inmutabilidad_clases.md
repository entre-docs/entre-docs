---
outline: deep
---

# Inmutabilidad de clases


La **inmutabilidad** significa que un objeto no puede modificar su estado (atributos) después de ser creado.

Para crear una clase inmutable se utilizan las siguientes características:

- Declarar la clase como `final` para evitar que otras clases hereden de ella.
- Declarar los atributos como `private final` para impedir que sean modificados o reasignados.
- Inicializar los atributos mediante el `constructor`.
- Proporcionar métodos `getters` para consultar los valores.
- No incluir métodos `setters` para evitar modificaciones.



```java
public final class House {

    private final int doors;
    private final int windows;
    private final double size;

    public House(int doors, int windows, double size) {
        this.doors = doors;
        this.windows = windows;
        this.size = size;
    }

    public int getDoors() {
        return doors;
    }

    public int getWindows() {
        return windows;
    }

    public double getSize() {
        return size;
    }
}
```
<br>


> [!IMPORTANT]  Importante
> `final` ayuda a implementar la inmutabilidad, pero no garantiza por sí solo que un objeto sea inmutable.
>
> Permite proteger los datos y evitar modificaciones accidentales, haciendo que el código sea más seguro y predecible.
