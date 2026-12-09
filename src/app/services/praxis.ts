import { Injectable } from '@angular/core';
import { CourseInfoData, CourseSectionId, UserAccount, WeeklyModule } from '../models/mission.model';

const USERS_KEY = 'praxis_users_v2';
const SESSION_KEY = 'praxis_active_user_v2';

@Injectable({
  providedIn: 'root'
})
export class PraxisService {
  readonly courseInfo: CourseInfoData = {
    courseTitle: 'PROYECTO INTEGRADOR DE SABERES I',
    code: 'TG-DS-B-N1-06',
    cycle: '1° CICLO',
    period: 'SEPTIEMBRE 2026 - MARZO 2027',
    career: 'Tecnología en Desarrollo de Software',
    teachers: 'McS. Anabel Molina Astudillo · Ing. Nancy Eras Eras',
    teacherBio: [
      '👋 ¡Hola! Soy Anabel.',
      'Soy Licenciada en Ciencias de la Educación Intercultural Bilingüe y Máster en Métodos de Investigación en Educación.',
      'Me apasiona enseñar, aprender y descubrir nuevas formas de mejorar la educación desde la práctica y la investigación.',
      'Actualmente soy directora del proyecto Neuro-Robi y fui co-directora del proyecto Atención Primaria en Adultos Mayores 2024.',
      'También tuve la oportunidad de ser Directora del Programa Hult Prize at UNAE (2021–2022), donde trabajé junto a estudiantes increíbles en temas de innovación social 💡.',
      'Como docente, disfruto mucho acompañarles en las materias de Comunicación, Metodología de la Investigación, Ética y Sostenibilidad y Desarrollo de Proyectos.',
      'Además, he tenido la suerte de colaborar en proyectos sociales y voluntariados con organizaciones de ayuda humanitaria, siempre aprendiendo del trabajo en equipo y del servicio a los demás 💪.',
      '🌱 Me considero un ser en proceso de construcción y crecimiento, que espera seguir aprendiendo cada día junto a ustedes.'
    ],
    rubricRows: [
      { partial: 'Primer Parcial', mgmt1: '40% (100)', mgmt2: '40% (100)', tests: '20% (100)', totalWeight: '33.33%' },
      { partial: 'Segundo Parcial', mgmt1: '40% (100)', mgmt2: '40% (100)', tests: '20% (100)', totalWeight: '33.33%' },
      { partial: 'Tercer Parcial', mgmt1: '40% (100)', mgmt2: '40% (100)', tests: '20% (100)', totalWeight: '33.33%' }
    ],
    resources: [
      { label: 'COMUNICACIÓN', detail: 'Avisos, lineamientos y acompañamiento del curso en EVA / aula.' },
      { label: 'PEA Archivo', detail: 'Programa de Estudios de Asignatura: Proyecto Integrador de Saberes I (U.1, U.2 y U.3).' },
      { label: 'PDF Semanas', detail: 'Guías y diapositivas semanales de trabajo de clase y autónomo.' },
      { label: 'INFORMACIÓN / RÚBRICA', detail: 'Evaluación sobre 100 puntos por parcial con normativa IEEE y ética en IA.' }
    ]
  };

  readonly modules: WeeklyModule[] = [
    {
      id: 'inicio',
      navLabel: 'Inicio',
      weekNumber: null,
      unitLabel: 'Presentación General del Curso',
      title: 'Bienvenida, PEA y Evaluación por Resultados de Aprendizaje',
      objectives: [
        'Conocer la estructura del curso Proyecto Integrador de Saberes I (1° Ciclo).',
        'Revisar la ponderación de evaluación por parciales y lineamientos académicos del PEA.'
      ],
      contents: [
        'Información general del curso y docentes responsables',
        'Presentación docente y canales de comunicación / PEA / PDF',
        'Rúbrica de evaluación: Gestión 1 (40%), Gestión 2 (40%), Pruebas (20%) por parcial'
      ],
      activitySummary: 'Revisa el perfil docente, los recursos del curso y la tabla de evaluación en la pestaña Inicio.',
      xpReward: 0,
      question: '',
      options: [],
      correctIndex: 0
    },
    {
      id: 'sem-1',
      navLabel: 'Semana 1',
      weekNumber: 1,
      unitLabel: 'Unidad 1 · Problemática y Árbol de Problemas',
      title: 'Bases teóricas de la problemática y árbol de problemas',
      objectives: [
        'Desarrollar conceptos de investigación y analizar una problemática de estudio.',
        'Identificar causas, problema central, efectos y una propuesta tecnológica.'
      ],
      contents: [
        'Bases teóricas de la identificación de problemática',
        'Identificación y justificación del problema',
        'Preguntas de investigación y planteamiento de objetivos',
        'Árbol de problemas aplicado a gamificación y web educativa'
      ],
      activitySummary: 'Elaborar un árbol de problemas con problema central, causas, efectos y propuesta tecnológica interactiva.',
      xpReward: 150,
      question: 'En un árbol de problemas para un proyecto de gamificación educativa, ¿dónde se ubican el origen del problema y las consecuencias?',
      options: [
        'Las causas van en la base/abajo, el problema central al centro y los efectos/consecuencias arriba',
        'Los efectos van abajo, las causas arriba y la propuesta tecnológica reemplaza el problema central',
        'Solo se listan los efectos sin analizar causas metodológicas ni tecnológicas'
      ],
      correctIndex: 0
    },
    {
      id: 'sem-2',
      navLabel: 'Semana 2',
      weekNumber: 2,
      unitLabel: 'Unidad 1 · Estado del Arte y PIENSA',
      title: 'Estado del Arte y preparación de pre-defensa PIENSA',
      objectives: [
        'Generar una propuesta de investigación enfocada en la pre-defensa del Proyecto Integrador (PIENSA).',
        'Comprender el concepto, propósito y función justificativa del Estado del Arte.'
      ],
      contents: [
        'Definición y propósito del Estado del Arte',
        'Diferenciación entre Estado del Arte, Revisión de Literatura y Marco Teórico',
        'Función del Estado del Arte como justificación y estructura base PIENSA'
      ],
      activitySummary: 'Consolidar el árbol de problemas y la propuesta base para la presentación PIENSA.',
      xpReward: 150,
      question: '¿Cuál es uno de los propósitos clave de trabajar el Estado del Arte en el proyecto?',
      options: [
        'Sustentar y justificar la investigación analizando qué se ha estudiado y qué vacíos o soluciones existen',
        'Sustituir la definición del problema central sin revisar antecedentes',
        'Copiar textualmente diapositivas de otros grupos sin contrastar ideas'
      ],
      correctIndex: 0
    },
    {
      id: 'sem-3',
      navLabel: 'Semana 3',
      weekNumber: 3,
      unitLabel: 'Unidad 1 · Fuentes Científicas y Pre-defensa',
      title: 'Búsqueda en bases confiables, artículos y estructura de pre-defensa',
      objectives: [
        'Identificar fuentes científicas confiables y bases de datos académicas.',
        'Reconocer la estructura de artículos científicos y organizar información por pertinencia y confiabilidad.'
      ],
      contents: [
        'Búsqueda y selección de información científica confiable',
        'Estructura de artículos científicos',
        'Apartados de pre-defensa: Portada, Problemática, Justificación, Objetivos, Propuesta y Antecedentes'
      ],
      activitySummary: 'Estructurar la presentación de pre-defensa con sus apartados solicitados y seleccionar fuentes confiables.',
      xpReward: 150,
      question: '¿Qué apartados se solicitan para la presentación de pre-defensa del proyecto según la Semana 3?',
      options: [
        'Portada, Problemática, Justificación, Objetivos, Propuesta y Antecedentes',
        'Únicamente código fuente, base de datos y cronograma de facturación',
        'Solo portada y conclusiones sin problemática ni antecedentes'
      ],
      correctIndex: 0
    },
    {
      id: 'sem-4',
      navLabel: 'Semana 4',
      weekNumber: 4,
      unitLabel: 'Unidad 1 · Objetivos y Revisión Bibliográfica',
      title: 'Formulación de objetivos, bases de indexación y matriz/PIENSA',
      objectives: [
        'Definir el objetivo general y los objetivos específicos diferenciando su función y alcance.',
        'Utilizar bases de indexación académicas y organizar la revisión bibliográfica.'
      ],
      contents: [
        'Diferencia y redacción guiada de objetivo general y objetivos específicos',
        'Bases de indexación (IEEE, SciELO, PubMed, Google Académico, ERIC)',
        'Presentación PIENSA y base de datos / registro de revisión bibliográfica'
      ],
      activitySummary: 'Redactar objetivos claros y organizar la base de datos de revisión bibliográfica junto con la presentación PIENSA.',
      xpReward: 150,
      question: '¿Cuál es la diferencia principal entre el objetivo general y los objetivos específicos?',
      options: [
        'El objetivo general expresa el propósito global del proyecto; los específicos detallan pasos o metas concretas para lograrlo',
        'Los objetivos específicos son más amplios que el objetivo general y no tienen relación con el problema',
        'El objetivo general es opcional y los específicos reemplazan la justificación'
      ],
      correctIndex: 0
    },
    {
      id: 'sem-5',
      navLabel: 'Semana 5',
      weekNumber: 5,
      unitLabel: 'Unidad 1 · Redacción Académica y Normativa IEEE',
      title: 'Redacción del Estado del Arte y citación bajo normas IEEE',
      objectives: [
        'Desarrollar párrafos analíticos y comparativos organizando antecedentes cronológicamente.',
        'Aplicar correctamente la normativa IEEE para citas y referencias bibliográficas.'
      ],
      contents: [
        'Organización cronológica de antecedentes',
        'Elaboración de párrafos analíticos y comparativos',
        'Normativa IEEE para citas y referencias (y uso ético de IA con validación propia)'
      ],
      activitySummary: 'Redactar párrafos analíticos/comparativos y aplicar formato IEEE en citas y referencias.',
      xpReward: 150,
      question: 'Al redactar el Estado del Arte y usar herramientas de apoyo o IA según el PEA y la Semana 5, ¿qué corresponde hacer?',
      options: [
        'Redactar con análisis crítico, aplicar normativa IEEE en citas/referencias y validar/declarar el uso de IA de forma ética',
        'Pegar texto sin revisar fuentes ni aplicar formato de citación alguno',
        'Omitir referencias bibliográficas si el contenido parece general'
      ],
      correctIndex: 0
    },
    {
      id: 'sem-6',
      navLabel: 'Semana 6',
      weekNumber: 6,
      unitLabel: 'Unidad 2 · Contexto, Estrategias y Delimitación',
      title: 'Análisis del contexto, estrategias de diagnóstico y delimitación',
      objectives: [
        'Analizar el contexto organizacional o comunitario (social, cultural, económico, institucional).',
        'Delimitar el problema en tiempo, espacio y alcance y aplicar estrategias de identificación.'
      ],
      contents: [
        '2.1.1 Análisis del contexto y 2.1.2 Contextualización y estrategias (observación, lluvia de ideas, entrevistas, encuestas, árbol)',
        '2.1.3 Relación causal (causas y consecuencias)',
        '2.1.4 Delimitación en tiempo, espacio y alcance'
      ],
      activitySummary: 'Aplicar estrategias de diagnóstico problemático y delimitar claramente tiempo, espacio y alcance del estudio.',
      xpReward: 150,
      question: '¿Qué tres dimensiones definen la delimitación del problema en la Semana 6?',
      options: [
        'Tiempo, espacio y alcance',
        'Presupuesto, logotipo y dominio web',
        'Lenguaje de programación, hosting y contraseña'
      ],
      correctIndex: 0
    },
    {
      id: 'sem-7',
      navLabel: 'Semana 7',
      weekNumber: 7,
      unitLabel: 'Unidad 2 · Justificación, Preguntas y Objetivos',
      title: 'Evidencias, preguntas de investigación y objetivos de gamificación',
      objectives: [
        'Sustentar la problemática con evidencias concretas y formular preguntas de investigación.',
        'Alinear problemática, justificación, preguntas y objetivos en un caso práctico de gamificación.'
      ],
      contents: [
        '2.2.1 Presentación de evidencias que sustenten la problemática',
        '2.2.2 Preguntas de investigación y 2.2.3 Definición de objetivos',
        'Actividad práctica: análisis de caso de gamificación y redacción de objetivos general y específicos'
      ],
      activitySummary: 'Analizar el caso práctico de gamificación y redactar la justificación alineada con pregunta y objetivos.',
      xpReward: 150,
      question: 'Para que la justificación y los objetivos estén bien alineados en la Semana 7, ¿qué deben conectar?',
      options: [
        'La problemática concreta, la pregunta/necesidad, el aporte/beneficiarios y los objetivos del proyecto',
        'Solo una lista de adornos visuales sin relación con la problemática',
        'Metas imposibles que no dependen del alcance real del proyecto'
      ],
      correctIndex: 0
    }
  ];

  private getUsers(): Record<string, UserAccount> {
    if (typeof localStorage === 'undefined') return {};
    try {
      const raw = localStorage.getItem(USERS_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  }

  private saveUsers(users: Record<string, UserAccount>): void {
    if (typeof localStorage === 'undefined') return;
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  }

  getActiveUsername(): string | null {
    if (typeof localStorage === 'undefined') return null;
    return localStorage.getItem(SESSION_KEY);
  }

  register(username: string, password: string): { ok: boolean; error?: string } {
    const clean = username.trim();
    const users = this.getUsers();
    const existingKey = Object.keys(users).find((k) => k.toLowerCase() === clean.toLowerCase());

    if (existingKey) {
      return { ok: false, error: 'Ese nombre de usuario ya existe. Inicia sesión o elige otro.' };
    }

    users[clean] = { password, completedWeeks: [] };
    this.saveUsers(users);
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(SESSION_KEY, clean);
    }
    return { ok: true };
  }

  login(username: string, password: string): { ok: boolean; error?: string } {
    const clean = username.trim();
    const users = this.getUsers();
    const matchedKey = Object.keys(users).find((k) => k.toLowerCase() === clean.toLowerCase());

    if (!matchedKey) {
      return { ok: false, error: 'Usuario no encontrado. Regístrate primero en "Crear Cuenta".' };
    }
    if (users[matchedKey].password !== password) {
      return { ok: false, error: 'Contraseña incorrecta. Inténtalo de nuevo.' };
    }

    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(SESSION_KEY, matchedKey);
    }
    return { ok: true };
  }

  logout(): void {
    if (typeof localStorage === 'undefined') return;
    localStorage.removeItem(SESSION_KEY);
  }

  getCompletedWeeks(): CourseSectionId[] {
    const active = this.getActiveUsername();
    if (!active) return [];
    const users = this.getUsers();
    return users[active]?.completedWeeks ? [...users[active].completedWeeks] : [];
  }

  completeWeek(weekId: CourseSectionId): void {
    if (weekId === 'inicio') return;
    const active = this.getActiveUsername();
    if (!active) return;
    const users = this.getUsers();
    if (!users[active]) return;

    if (!users[active].completedWeeks.includes(weekId)) {
      users[active].completedWeeks.push(weekId);
      this.saveUsers(users);
    }
  }

  resetProgress(): void {
    const active = this.getActiveUsername();
    if (!active) return;
    const users = this.getUsers();
    if (!users[active]) return;
    users[active].completedWeeks = [];
    this.saveUsers(users);
  }

  getLevelTitle(xp: number): string {
    if (xp >= 1050) return 'Arquitecto PIENSA';
    if (xp >= 750) return 'Investigador Semilla';
    if (xp >= 450) return 'Explorador del Estado del Arte';
    if (xp >= 150) return 'Cazador de Problemáticas';
    return 'Novato del PEA';
  }
}