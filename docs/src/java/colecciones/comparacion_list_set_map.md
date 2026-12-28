---
outline: deep
---

# Comparación List, Set y Map

## List

|Implementación|Características|
|--------------|---------------|
|`ArrayList`|Arreglo dinámico. Acceso rápido por índice|
|`LinkedList`|Lista doblemente enlazada. Inserciones y eliminaciones eficientes en posiciones conocidas|


## Set

|Implementación|Características|
|--------------|---------------|
|`HashSet`|Elementos únicos. Sin orden garantizado|
|`LinkedHashSet`|Elementos únicos. Mantiene el orden de inserción|
|`TreeSet`|Elementos únicos. Mantiene los elementos ordenados|


## Map

|Implementación|Características|
|--------------|---------------|
|`HashMap`|Claves únicas. Sin orden garantizado|
|`LinkedMap`|Claves únicas. Mantiene el orden de inserción|
|`TreeMap`|Claves únicas. Mantiene las claves ordenadas|



## Cuándo usar cada colección

|Necesidad|Colección|
|---------|---------|
|Almacenar elementos y permitir duplicarlos|*Array List*|
|Realizar inserciones y eliminaciones frecuentes en una lista|*LinkedList*|
|Almacenar elementos únicos sin importar el orden|*HashSet*|
|Almacenar elementos únicos conservando el orden de inserción|*LinkedHashSet*|
|Almacenar elementos únicos y ordenarlos|*TreeSet*|
|Asociar claves y valores sin necesitar orden|*HashMap*|
|Asociar claves y valores conservando el orden de inserción|*LinkedHashMap*|
|Asociar claves y valores ordenando las claves|*TreeMap*|