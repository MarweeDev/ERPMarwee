import { Routes } from '@angular/router';
import { AdminLayoutComponent } from './layouts/admin-layout/admin-layout.component';
import { AdminDashboardComponent } from './pages/dashboard/admin-dashboard.component';
import { AdminModulePageComponent } from './pages/module-page/admin-module-page.component';

export const adminRoutes: Routes = [
    {
        path: '',
        component: AdminLayoutComponent,
        children: [
            { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
            { path: 'dashboard', component: AdminDashboardComponent, title: 'ERP Marwee' },
            {
                path: 'colaboradores',
                component: AdminModulePageComponent,
                title: 'Colaboradores',
                data: {
                    title: 'Colaboradores',
                    eyebrow: 'Talento humano',
                    description: 'Registro, consulta y seguimiento de colaboradores internos y contratistas.',
                    stats: ['0 activos', '0 ingresos pendientes', '0 novedades'],
                    actions: ['Nuevo colaborador', 'Importar empleados', 'Exportar listado'],
                    columns: ['Documento', 'Nombre', 'Cargo', 'Centro de costo', 'Estado'],
                    insights: ['Ficha completa por persona con datos laborales y contacto.', 'Base para certificados, organigrama y documentos.', 'Control de estado laboral y novedades administrativas.'],
                    workflow: ['Cargar datos basicos', 'Asignar cargo y centro de costo', 'Activar expediente del colaborador'],
                    emptyState: 'Sin colaborador'
                }
            },
            {
                path: 'areas',
                component: AdminModulePageComponent,
                title: 'Areas',
                data: {
                    title: 'Areas',
                    eyebrow: 'Estructura empresarial',
                    description: 'Departamentos y equipos de trabajo que organizan la operacion de Marwee.',
                    stats: ['0 areas', '0 dependencias', '0 responsables'],
                    actions: ['Crear area', 'Asignar responsable', 'Ver jerarquia'],
                    columns: ['Area', 'Responsable', 'Area padre', 'Colaboradores', 'Estado'],
                    insights: ['Define la estructura funcional de la empresa.', 'Permite agrupar cargos, lideres y colaboradores.', 'Prepara la informacion para el organigrama.'],
                    workflow: ['Crear areas principales', 'Relacionar subareas', 'Asignar responsables'],
                    emptyState: 'Sin area'
                }
            },
            {
                path: 'cargos',
                component: AdminModulePageComponent,
                title: 'Cargos',
                data: {
                    title: 'Cargos',
                    eyebrow: 'Perfiles laborales',
                    description: 'Definicion de cargos, responsabilidades y relacion con las areas de la empresa.',
                    stats: ['0 cargos', '0 vacantes', '0 asignados'],
                    actions: ['Crear cargo', 'Duplicar cargo', 'Exportar cargos'],
                    columns: ['Cargo', 'Area', 'Descripcion', 'Colaboradores', 'Estado'],
                    insights: ['Normaliza nombres y responsabilidades.', 'Ayuda a mantener consistencia en certificados.', 'Facilita filtros por rol y area.'],
                    workflow: ['Definir cargo', 'Relacionar area', 'Asignar colaboradores'],
                    emptyState: 'Sin cargo'
                }
            },
            {
                path: 'centros-costo',
                component: AdminModulePageComponent,
                title: 'Centros de costo',
                data: {
                    title: 'Centros de costo',
                    eyebrow: 'Control financiero',
                    description: 'Clasificacion de gastos, personas y procesos por centros de costo.',
                    stats: ['0 centros', '0 activos', '0 sin asignar'],
                    actions: ['Crear centro', 'Asignar colaboradores', 'Exportar centros'],
                    columns: ['Codigo', 'Nombre', 'Responsable', 'Colaboradores', 'Estado'],
                    insights: ['Organiza el gasto operativo por unidad.', 'Permite reportes financieros mas claros.', 'Conecta personas, areas y procesos.'],
                    workflow: ['Crear codigo', 'Definir responsable', 'Asignar colaboradores'],
                    emptyState: 'Sin centro'
                }
            },
            {
                path: 'organigrama',
                component: AdminModulePageComponent,
                title: 'Organigrama',
                data: {
                    title: 'Organigrama',
                    eyebrow: 'Jerarquia',
                    description: 'Vista de relacion entre areas, lideres y colaboradores.',
                    stats: ['0 lideres', '0 niveles', '0 equipos'],
                    actions: ['Ver arbol', 'Asignar lider', 'Actualizar jerarquia'],
                    columns: ['Lider', 'Equipo', 'Area', 'Reporta a', 'Estado'],
                    insights: ['Visualiza dependencias internas.', 'Aclara lineas de reporte.', 'Ayuda a detectar equipos sin lider asignado.'],
                    workflow: ['Asignar lideres', 'Relacionar reportes', 'Revisar niveles'],
                    emptyState: 'Sin relacion'
                }
            },
            {
                path: 'bancos',
                component: AdminModulePageComponent,
                title: 'Datos bancarios',
                data: {
                    title: 'Datos bancarios',
                    eyebrow: 'Informacion sensible',
                    description: 'Administracion controlada de cuentas bancarias asociadas a colaboradores.',
                    stats: ['0 cuentas', '0 pendientes', '0 verificadas'],
                    actions: ['Registrar cuenta', 'Validar informacion', 'Exportar pagos'],
                    columns: ['Colaborador', 'Banco', 'Tipo', 'Cuenta principal', 'Estado'],
                    insights: ['Modulo sensible con informacion financiera.', 'Prepara pagos y validaciones internas.', 'Debe operar con permisos estrictos.'],
                    workflow: ['Registrar cuenta', 'Validar titularidad', 'Marcar cuenta principal'],
                    emptyState: 'Sin cuenta'
                }
            },
            {
                path: 'certificados',
                component: AdminModulePageComponent,
                title: 'Certificados',
                data: {
                    title: 'Certificados',
                    eyebrow: 'Gestion documental',
                    description: 'Generacion y control de certificados laborales y administrativos.',
                    stats: ['0 generados', '0 borradores', '0 anulados'],
                    actions: ['Generar certificado', 'Crear plantilla', 'Consultar historial'],
                    columns: ['Certificado', 'Colaborador', 'Tipo', 'Fecha', 'Estado'],
                    insights: ['Centraliza certificados emitidos.', 'Permite trabajar con plantillas por tipo.', 'Deja historial por colaborador.'],
                    workflow: ['Seleccionar colaborador', 'Elegir plantilla', 'Emitir y guardar PDF'],
                    emptyState: 'Sin certificado'
                }
            },
            {
                path: 'documentos',
                component: AdminModulePageComponent,
                title: 'Documentos',
                data: {
                    title: 'Documentos',
                    eyebrow: 'Archivo interno',
                    description: 'Repositorio administrativo para soportes, contratos y documentos de colaboradores.',
                    stats: ['0 documentos', '0 contratos', '0 soportes'],
                    actions: ['Cargar documento', 'Crear carpeta', 'Filtrar archivo'],
                    columns: ['Documento', 'Tipo', 'Asociado a', 'Fecha carga', 'Estado'],
                    insights: ['Ordena archivos internos por tipo.', 'Relaciona documentos con colaboradores.', 'Reduce perdida de soportes administrativos.'],
                    workflow: ['Cargar archivo', 'Clasificar documento', 'Asociar expediente'],
                    emptyState: 'Sin documento'
                }
            },
            {
                path: 'usuarios-roles',
                component: AdminModulePageComponent,
                title: 'Usuarios y roles',
                data: {
                    title: 'Usuarios y roles',
                    eyebrow: 'Seguridad',
                    description: 'Control de accesos, perfiles y permisos para operar el ERP.',
                    stats: ['0 usuarios', '0 roles', '0 bloqueados'],
                    actions: ['Crear usuario', 'Asignar rol', 'Revisar permisos'],
                    columns: ['Usuario', 'Correo', 'Rol', 'Ultimo acceso', 'Estado'],
                    insights: ['Define quien puede operar cada modulo.', 'Separa perfiles administrativos y consulta.', 'Base para proteger datos sensibles.'],
                    workflow: ['Crear usuario', 'Asignar rol', 'Activar acceso'],
                    emptyState: 'Sin usuario'
                }
            },
            {
                path: 'auditoria',
                component: AdminModulePageComponent,
                title: 'Auditoria',
                data: {
                    title: 'Auditoria',
                    eyebrow: 'Trazabilidad',
                    description: 'Registro de acciones relevantes sobre datos administrativos y documentos.',
                    stats: ['0 eventos hoy', '0 alertas', '0 usuarios activos'],
                    actions: ['Filtrar eventos', 'Exportar log', 'Revisar alertas'],
                    columns: ['Fecha', 'Usuario', 'Accion', 'Entidad', 'Detalle'],
                    insights: ['Muestra trazabilidad de operaciones.', 'Ayuda a revisar cambios sensibles.', 'Permite detectar acciones inusuales.'],
                    workflow: ['Filtrar evento', 'Revisar actor', 'Exportar evidencia'],
                    emptyState: 'Sin evento'
                }
            }
        ]
    }
];
