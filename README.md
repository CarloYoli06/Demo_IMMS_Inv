# Ecosistema de Gestión de Activos (IMSS)

Este proyecto es un prototipo interactivo para el **Ecosistema de Gestión de Activos** orientado a instituciones de salud gubernamentales (IMSS). Ofrece una interfaz de nivel empresarial, formal y ágil, utilizando los lineamientos visuales de la institución.

## Tecnologías Utilizadas

- **React 19**: Biblioteca principal para la interfaz de usuario.
- **Vite**: Entorno de desarrollo rápido y empaquetador.
- **Tailwind CSS v4**: Para un diseño responsivo, moderno y escalable.
- **Radix UI**: Componentes base accesibles y robustos.
- **Lucide React**: Biblioteca de íconos vectoriales claros y consistentes.
- **Recharts**: Herramienta para la generación de gráficas y reportes visuales.

## Características Principales

- **Simulador de Múltiples Roles**: Vistas y permisos que se adaptan automáticamente según el tipo de usuario logueado:
  - *Usuario Común*
  - *Administrador*
  - *Usuario Maestro*
- **Panel de Control (Dashboard)**: Gráficas interactivas y métricas generales del estado de los activos institucionales.
- **Gestión de Inventario**: Módulo para la administración, búsqueda avanzada y control de los bienes.
- **Ficha Técnica (Detalle de Activos)**: Vista específica de cada bien, incluyendo su estado, ubicación e historial.
- **Gestión de Incidencias**: Sistema de tickets para el reporte y seguimiento de problemas técnicos o mantenimiento.
- **Autorización de Traslados**: Flujo seguro para gestionar la reubicación de activos entre diferentes áreas, departamentos o unidades de la entidad.
- **Simulación de Escáner QR**: Interfaz móvil simulada diseñada para operar la lectura ágil de códigos en dispositivos físicos.

## Instalación y Uso

Asegúrate de tener [Node.js](https://nodejs.org/) instalado en tu máquina.

1. **Clonar el repositorio**:
   ```bash
   git clone https://github.com/CarloYoli06/Demo_IMMS_Inv.git
   cd Demo_IMMS_Inv
   ```

2. **Instalar dependencias**:
   ```bash
   npm install
   ```

3. **Iniciar el servidor de desarrollo**:
   ```bash
   npm run dev
   ```
   Abre [http://localhost:5173](http://localhost:5173) para visualizar la aplicación en tu navegador.

## Comandos Adicionales

- `npm run build`: Compila la aplicación, optimizada para su despliegue en producción dentro de la carpeta `dist`.
- `npm run lint`: Ejecuta el linter (ESLint) para analizar el código en busca de posibles errores de sintaxis o formato.
- `npm run preview`: Permite previsualizar localmente la versión compilada (`dist`) antes de subirla a producción.

---

*Prototipo interactivo desarrollado para demostración, control y evaluación operativa de la gestión de activos en el IMSS.*
