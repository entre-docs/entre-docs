import { DefaultTheme } from "vitepress"

export const sidebarJava = (): DefaultTheme.SidebarItem[] => {
    return [
        {
            text: 'Introducción a Java',
            collapsed: false,
            items: [
                { text: 'Descarga e Instalación de IntelliJ y JDK', link: '/java/intellij_y_jdk' },
                { text: 'Fundamentos del lenguaje Java', link: '/java/fundamentos_java' },
                { text: 'Tipos de Datos', link: '/java/tipos_de_datos' },
                { text: 'Java y Javac', link: '/java/java_javac' },
                { text: 'Clase Scanner', link: '/java/clase_scanner' },
            ]
        },
        {
            text: 'Estructuras de Control',
            collapsed: true,
            items: [
                {
                    text: 'Sentencias Condicionales',
                    collapsed: true,
                    items: [
                        { text: 'if else', link: '/java/estructuras_control/if_else' },
                        { text: 'switch', link: '/java/estructuras_control/switch' },
                    ]
                },
                {
                    text: 'Sentencias de Iteración',
                    collapsed: true,
                    items: [
                        { text: 'for', link: '/java/estructuras_control/for' },
                        { text: 'while', link: '/java/estructuras_control/while' },
                        { text: 'do while', link: '/java/estructuras_control/do_while' },
                    ]
                }
            ]
        },
        {
            text: 'Clases y Objetos',
            collapsed: true,
            items: [
                { text: 'Clase y objeto', link: '/java/clase_objeto' },
                { text: 'Métodos y Accesadores', link: '/java/metodos_y_accesadores' },
                { text: 'Clases Wrapper', link: '/java/clases_wrapper' },
                { text: 'Clase String', link: '/java/clase_string' },
                { text: 'Métodos equals y hashCode', link: '/java/equals_hashcode' },
                { text: 'Atributo de Instancia vs Atributo static', link: '/java/atributo_instancia_vs_atributo_static' },
                { text: 'Bloque static', link: '/java/bloque_static' },
                { text: 'Método Main', link: '/java/metodo_main' },
                { text: 'Dependencia entre clases', link: '/java/dependencia_entre_clases' },
            ]
        },
        {
            text: 'Programación Orientada a Objetos',
            collapsed: true,
            items: [
                { text: 'Encapsulamiento', link: '/java/encapsulamiento' },
                { text: 'Abstracción', link: '/java/abstraccion' },
                { text: 'Herencia e Interface', link: '/java/herencia_interface' },
                { text: 'Herencia vs. Composición', link: '/java/herencia_vs_composicion' },
                { text: 'Polimorfismo', link: '/java/polimorfismo' },
                { text: 'Inmutabilidad de Clases', link: '/java/inmutabilidad_clases' },
                { text: 'Clases abstractas, anónimas e Interfaces', link: '/java/clases_abstractas_interfaces' },
                { text: 'Enum', link: '/java/enum' },
            ]
        },
        {
            text: 'Estructura de datos y Colecciones',
            collapsed: true,
            items: [
                { text: 'Tipo de colecciones', link: '/java/colecciones/tipo_colecciones' },
                { text: 'HashSet y LinkedHashSet', link: '/java/colecciones/hashset_linkedhashset' },
                { text: 'TreeSet y Comparable', link: '/java/colecciones/treeset_comparable' },
                { text: 'Map: HashMap, LinkedhashMap y TreeMap', link: '/java/colecciones/map_hashmap_linkedhashmap_treemap' },
                { text: 'Comparación: List, Set, Map', link: '/java/colecciones/comparacion_list_set_map' },
                { text: 'Iterator y ListIterator', link: '/java/colecciones/iteradores' },
                { text: 'Rendimiento de ArrayList y LinkedList', link: '/java/colecciones/rendimiento_listas' },
            ]
        }

    ]
}