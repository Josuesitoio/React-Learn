export interface TechItem {
  id: string;
  title: string;
  category: string;
  level: 'Básico' | 'Intermedio' | 'Avanzado';
  description: string;
}

export const TECH_ITEMS: TechItem[] = [
  {
    id: '1',
    title: 'Componentes Funcionales',
    category: 'Fundamentos',
    level: 'Básico',
    description:
      'Bloques reutilizables de interfaz que reciben props y devuelven elementos JSX.',
  },
  {
    id: '2',
    title: 'useState Hook',
    category: 'Estado',
    level: 'Básico',
    description:
      'Permite declarar y actualizar estado local dentro de un componente funcional.',
  },
  {
    id: '3',
    title: 'useMemo Hook',
    category: 'Rendimiento',
    level: 'Intermedio',
    description:
      'Memoriza valores derivados como listas filtradas para evitar cálculos innecesarios.',
  },
  {
    id: '4',
    title: 'FlatList',
    category: 'Listas',
    level: 'Básico',
    description:
      'Componente de React Native optimizado para renderizar listas largas de elementos.',
  },
  {
    id: '5',
    title: 'TextInput Controlado',
    category: 'Formularios',
    level: 'Básico',
    description:
      'Entrada de texto cuyo valor está sincronizado directamente con el estado de React.',
  },
  {
    id: '6',
    title: 'useEffect Hook',
    category: 'Ciclo de vida',
    level: 'Intermedio',
    description:
      'Ejecuta efectos secundarios como peticiones a APIs o suscripciones al cambiar dependencias.',
  },
  {
    id: '7',
    title: 'Context API',
    category: 'Estado',
    level: 'Intermedio',
    description:
      'Comparte estado global entre múltiples componentes sin pasar props manualmente.',
  },
  {
    id: '8',
    title: 'TypeScript en React',
    category: 'Tipado',
    level: 'Intermedio',
    description:
      'Añade tipado estático a props, estados y datos para detectar errores antes de ejecutar.',
  },
];
