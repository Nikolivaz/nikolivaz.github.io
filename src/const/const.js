export const studies = [
  {
    title: "Licenciatura en Ciencia de Datos (en curso)",
    corporation: "UBA - Facultad de Ciencias Exactas",
    date: "03/2023 – 11/2028 - aproximado",
  },
  {
    title: "Cursos de Formación en Data Analytics y Visualización",
    corporation: "Power BI (Microsoft), Data Analytics (IBM).",
    date: "06/2025 – 02/2026",
  },
  {
    title: 'Colegio Secundario Técnico - Maestro Mayor de Obras',
    corporation: "EEST N°1 - General J. Madariaga",
    date: "Finalizado en 2021",
  },
];

export const IconKeys = {
  html: "html",
  css: "css",
  javaScript: "javaScript",
  react: "react",
  astro: "astro",
  materialUi: "materialUi",
  nextjs: "nextjs",
  redux: "redux",
  styled: "styled",
  tailwind: "tailwind",
  radix: "radix",
  reactQuery: "reactQuery",
  typeScript: "typeScript",
  zustand: "zustand",
  git: "git",
  github: "github",
  stripe: "stripe",
  shadcn: "shadcn",
  nodejs: "nodejs",
  mongodb: "mongodb",
  vite: "vite",
  powerbi: "powerbi",
  excel: "excel",
  fabric: "fabric",
  githubb: "githubb",
  sql: "sql",
  python: "python",
  pandas: "pandas",
  matplotlib: "matplotlib",
  seaborn: "seaborn",
  communication: "communication",
  flex: "flex",
  time: "time",
  team: "team",
  adapt: "adapt",
  // here add more icon keys
};

export const skills = [
  {
    title: "Power BI",
    icon: IconKeys.powerbi,
  },
  {
    title: "Excel",
    icon: IconKeys.excel,
  },
  {
    title: "Fabric",
    icon: IconKeys.fabric,
  },
  {
    title: "SQL",
    icon: IconKeys.sql,
  },
  {
    title: "Python",
    icon: IconKeys.python,
  },
  {
    title: "Pandas",
    icon: IconKeys.pandas,
  },
  {
    title: "Matplotlib",
    icon: IconKeys.matplotlib,
  },
  {
    title: "Seaborn",
    icon: IconKeys.seaborn,
  },

  {
    title: "Github",
    icon: IconKeys.githubb,
  },
  {
    title: "HTML",
    icon: IconKeys.html,
  },
  {
    title: "JavaScript",
    icon: IconKeys.javaScript,
  },
];

export const soft_skills = [
  {
    title: "Comunicación",
    icon: IconKeys.communication,
  },
  {
    title: "Flexibilidad",
    icon: IconKeys.flex,
  },
  {
    title: "Gestión del Tiempo",
    icon: IconKeys.time,
  },
  {
    title: "Trabajo en Equipo",
    icon: IconKeys.team,
  },
  {
    title: "Adaptabilidad",
    icon: IconKeys.adapt,
  },
];

export const projects = [
  {
    img: "../../../img/DASH-EmpleoRegistrado.png",
    title: "CABA - Distribución del Empleo Formal",
    link: "https://app.powerbi.com/view?r=eyJrIjoiMzI2MTBlMGItNDVkNi00ZGVlLWJmYjAtNTQxNDg3ZjY4OWVjIiwidCI6ImIyNzg4MzIxLWFjYjgtNDc4OC04NmUzLThhYTQ1M2U1NDkyMiIsImMiOjR9",
    description: `Proyecto de visualización con un mapa interactivo personalizado y métricas sobre salario y empleo registrado en CABA.`,
    technologies: [
      {
        icon: IconKeys.powerbi,
      },
      {
        icon: IconKeys.excel,
      },
      {
        icon: IconKeys.fabric,
      },
    ],
  },
  {
    img: "../../../img/DASH-Sales.png",
    title: "KPIs Coffee Store",
    link: "https://app.powerbi.com/view?r=eyJrIjoiNWY5NDIzMmItMGJjZi00OTAzLWI5MjItNGUzZDAxYmQyNDkxIiwidCI6ImIyNzg4MzIxLWFjYjgtNDc4OC04NmUzLThhYTQ1M2U1NDkyMiIsImMiOjR9",
    description: `Proyecto de visualización de KPIs de una tienda de café y para identificar productos con bajo margen de ganancia.`,
    technologies: [
      {
        icon: IconKeys.powerbi,
      },
      {
        icon: IconKeys.excel,
      },
      {
        icon: IconKeys.sql,
      },
      {
        icon: IconKeys.fabric,
      },
    ],
  },
  {
    img: "../../../img/DASH-Ingresos.png",
    title: "Seguimiento Financiero",
    link: "https://app.powerbi.com/view?r=eyJrIjoiMDVjMWFmYjEtMjcxZS00YTc0LWI4NmItYTZmYjA2MGNlN2EzIiwidCI6ImIyNzg4MzIxLWFjYjgtNDc4OC04NmUzLThhYTQ1M2U1NDkyMiIsImMiOjR9",
    description: `Proyecto de seguimiento financiero de un negocio en sus gastos, buscando bajar costos debido a irregularidades.`,
    technologies: [
      {
        icon: IconKeys.powerbi,
      },
      {
        icon: IconKeys.excel,
      },
      {
        icon: IconKeys.fabric,
      },
    ],
  },
  {
    img: "../../../img/DASH-Cantantes.png",
    title: "Artistas Argentinos",
    link: "https://app.powerbi.com/view?r=eyJrIjoiZDNlOGI0MGItMDU3Ny00MmE1LTkzZGEtZTYwOTg1Nzg2MjdjIiwidCI6ImIyNzg4MzIxLWFjYjgtNDc4OC04NmUzLThhYTQ1M2U1NDkyMiIsImMiOjR9",
    description: `Proyecto experimental dónde se exploran distintos artistas argentinos por género musical, se obtienen álbumes y canciones.`,
    technologies: [
      {
        icon: IconKeys.powerbi,
      },
      {
        icon: IconKeys.excel,
      },
      {
        icon: IconKeys.fabric,
      },
    ],
  },
  {
    img: "../../../img/DASH-Compras.png",
    title: "Análisis de Compras por Status",
    link: "https://app.powerbi.com/view?r=eyJrIjoiZTFjYzJmZGUtNjI0My00NmEwLWJjMmQtNWI0ZThjMGMyYjFlIiwidCI6ImIyNzg4MzIxLWFjYjgtNDc4OC04NmUzLThhYTQ1M2U1NDkyMiIsImMiOjR9",
    description: `Este Proyecto busca visualizar gastos realizados por distintos empleados de una empresa y deducir costos.`,
    technologies: [
      {
        icon: IconKeys.powerbi,
      },
      {
        icon: IconKeys.excel,
      },
      {
        icon: IconKeys.fabric,
      },
    ],
  },
];
