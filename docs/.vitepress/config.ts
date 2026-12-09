import { defineConfig, type DefaultTheme } from 'vitepress'
import { withMermaid } from 'vitepress-plugin-mermaid'
import {
    sidebarDocker, sidebarAngular, sidebarOracle, sidebarPostgresql, sidebarGit, sidebarJava,
    sidebarReact, sidebarNode, sidebarJavascript, sidebarTypescript, sidebarPython, sidebarNext,
    sidebarLinux, sidebarWindows, sidebarVSC, sidebarSpringboot
} from './routes/sidebars';
import { navbar } from './routes'
import { sidebarBootstrap } from './routes/sidebars/bootstrap5';
import { sidebarAWS } from './routes/sidebars/aws';
import { sidebarPatrones } from './routes/sidebars/patrones';
import { sidebarAzure } from './routes/sidebars/azure';
import { sidebarKotlin } from './routes/sidebars/kotlin';
import { sidebarHTML } from './routes/sidebars/html';
import { sidebarKubernetes } from './routes/sidebars/kubernetes';


export default withMermaid(defineConfig({

    // Source Dir
    srcDir: './src',

    // Pagefind se genera después del build, no existe en tiempo de compilación
    vite: {
        optimizeDeps: {
            include: ['mermaid', 'fastdom']
        },
        plugins: [
            {
                // En docs:dev sirve un stub vacío para que no falle la resolución
                // En docs:build el módulo queda como external (no se bundlea)
                name: 'pagefind-dev-stub',
                resolveId(id) {
                    if (id === '/pagefind/pagefind.js') return id
                },
                load(id) {
                    if (id === '/pagefind/pagefind.js') {
                        return `export async function init() {}
export async function search() { return { results: [] } }`
                    }
                }
            }
        ],
        build: {
            rollupOptions: {
                external: ['/pagefind/pagefind.js']
            }
        }
    },

    // site-level options
    title: 'Entre Docs',
    description: 'Documentación y apuntes',

    lastUpdated: true,

    head: [
        // icono svg+xml especifica que el favicon es un svg para que el navegador lo interprete correctamente
        ['link', { rel: 'icon', type: 'image/svg+xml', href: '/logo-dev.svg'}]
    ],

    themeConfig: {

        // NAVBAR
        nav: navbar(),

        // SIDEBAR
        sidebar: {
            '/angular/': sidebarAngular(),
            '/aws/': sidebarAWS(),
            '/azure/': sidebarAzure(),
            '/bootstrap5/': sidebarBootstrap(),
            '/docker/': sidebarDocker(),
            '/git/': sidebarGit(),
            '/html/': sidebarHTML(),
            '/java/': sidebarJava(),
            '/javascript/': sidebarJavascript(),
            '/kotlin/': sidebarKotlin(),
            '/kubernetes/': sidebarKubernetes(),
            '/next/': sidebarNext(),
            '/node/': sidebarNode(),
            '/oracle/': sidebarOracle(),
            '/os/linux/': sidebarLinux(),
            '/os/windows/': sidebarWindows(),
            '/patrones/': sidebarPatrones(),
            '/postgresql/': sidebarPostgresql(),
            '/python/': sidebarPython(),
            '/react': sidebarReact(),
            '/springboot/': sidebarSpringboot(),
            '/typescript/': sidebarTypescript(),
            '/vsc/': sidebarVSC(),

        },

        // search: {
        //     provider: 'local',
        //     options: {
        //         translations: {
        //             button: {
        //                 buttonText: 'Buscar'
        //             },
        //             modal: {
        //                 displayDetails: "Ver detalles",
        //                 noResultsText: 'No se encontraron coincidencias para: ',
        //                 resetButtonTitle: 'Borrar',
        //                 footer: {
        //                     closeText: 'Cerrar',
        //                     navigateText: 'Navegar',
        //                     selectText: 'Seleccionar',
        //                 }
        //             }
        //         }
        //     }
        // }
    }

}))
