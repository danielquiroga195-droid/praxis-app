import { Injectable } from '@angular/core';
import { Mission, UserAccount } from '../models/mission.model';

@Injectable({
  providedIn: 'root'
})
export class PraxisService {
  private readonly USERS_KEY = 'praxis_users';
  private readonly ACTIVE_USER_KEY = 'praxis_active_user';

  readonly missions: Mission[] = [
    {
      id: 1,
      unit: 'Unidad 1: Estado del arte',
      shortTitle: '1. ESTADO DEL ARTE',
      missionName: 'Bases, Fuentes y Normativa',
      xp: 200,
      question: 'Según la Unidad 1 del PEA, ¿qué diferencia clave existe al estructurar el Estado del Arte y la normativa del documento?',
      options: [
        'Analiza investigaciones previas, usa bases confiables y aplica citas/referencias bajo normativa (como IEEE)',
        'Consiste únicamente en copiar resúmenes sin verificar fuentes ni formato',
        'Reemplaza la delimitación del problema y los objetivos de investigación'
      ],
      correctIndex: 0
    },
    {
      id: 2,
      unit: 'Unidad 1: Estado del arte',
      shortTitle: '2. ANTECEDENTES',
      missionName: 'Redacción y Comparativa',
      xp: 200,
      question: '¿Cómo se organiza y redacta el Estado del Arte según los contenidos de la Unidad 1?',
      options: [
        'En orden alfabético de títulos sin análisis crítico',
        'Organización cronológica (internacional, regional, nacional) con párrafos analíticos y comparativos',
        'Solo listando enlaces web sin comparar estudios previos'
      ],
      correctIndex: 1
    },
    {
      id: 3,
      unit: 'Unidad 2: Problemática teórica y práctica',
      shortTitle: '3. PROBLEMÁTICA',
      missionName: 'Contexto y Delimitación',
      xp: 200,
      question: 'En la Unidad 2 (Problemática teórica y práctica), ¿qué elementos se trabajan al identificar el problema?',
      options: [
        'Solo el presupuesto final del software',
        'Análisis del contexto, causas y consecuencias, y delimitación en tiempo, espacio y alcance',
        'Únicamente el diseño de colores de la interfaz'
      ],
      correctIndex: 1
    },
    {
      id: 4,
      unit: 'Unidad 2: Problemática teórica y práctica',
      shortTitle: '4. EVIDENCIA Y ODS',
      missionName: 'Instrumentos y Sostenibilidad',
      xp: 200,
      question: '¿Qué aspectos integran la evaluación del problema y la articulación ambiental en la Unidad 2?',
      options: [
        'Identificación de usuarios, instrumentos (encuesta/entrevista) y componentes ambientales / sostenibilidad',
        'Evitar encuestas y omitir cualquier enfoque ambiental',
        'Publicar el código sin validar necesidades reales'
      ],
      correctIndex: 0
    },
    {
      id: 5,
      unit: 'Unidad 3: Desarrollo del anteproyecto',
      shortTitle: '5. METODOLOGÍA',
      missionName: 'Etapas, Recursos y Arquitectura',
      xp: 200,
      question: 'Según la Unidad 3, ¿qué se define al estructurar la metodología y los recursos del anteproyecto?',
      options: [
        'Solo el nombre comercial del proyecto',
        'Etapas y métodos aplicables, recursos disponibles, arquitectura base y diagramas de componentes/procesos',
        'Únicamente las calificaciones por parcial'
      ],
      correctIndex: 1
    },
    {
      id: 6,
      unit: 'Unidad 3: Desarrollo del anteproyecto',
      shortTitle: '6. ANTEPROYECTO',
      missionName: 'Resultados y Documentación',
      xp: 200,
      question: '¿Qué comprende el cierre del anteproyecto en la Unidad 3 del PEA?',
      options: [
        'Idea base, maquetación de resultados esperados, cronograma y documento de anteproyecto integrado',
        'Dejar el proyecto sin cronograma ni documentación',
        'Presentar solo un título sin propuesta funcional'
      ],
      correctIndex: 0
    }
  ];

  private getUsersStore(): Record<string, UserAccount> {
    try {
      return JSON.parse(localStorage.getItem(this.USERS_KEY) || '{}');
    } catch {
      return {};
    }
  }

  private saveUsersStore(store: Record<string, UserAccount>): void {
    localStorage.setItem(this.USERS_KEY, JSON.stringify(store));
  }

  getActiveUsername(): string | null {
    return localStorage.getItem(this.ACTIVE_USER_KEY);
  }

  login(username: string, password: string): { ok: boolean; error?: string } {
    const store = this.getUsersStore();
    if (!store[username]) {
      return { ok: false, error: 'Este usuario no existe. Cambia a "Crear Cuenta" para registrarte.' };
    }
    if (store[username].password !== password) {
      return { ok: false, error: 'Contraseña incorrecta. Verifica tus credenciales.' };
    }
    localStorage.setItem(this.ACTIVE_USER_KEY, username);
    return { ok: true };
  }

  register(username: string, password: string): { ok: boolean; error?: string } {
    const store = this.getUsersStore();
    if (store[username]) {
      return { ok: false, error: 'Ese nombre de usuario ya está en uso.' };
    }
    store[username] = { password, completed: [] };
    this.saveUsersStore(store);
    localStorage.setItem(this.ACTIVE_USER_KEY, username);
    return { ok: true };
  }

  logout(): void {
    localStorage.removeItem(this.ACTIVE_USER_KEY);
  }

  getCompletedMissions(): number[] {
    const user = this.getActiveUsername();
    if (!user) return [];
    const store = this.getUsersStore();
    return store[user]?.completed || [];
  }

  completeMission(missionId: number): void {
    const user = this.getActiveUsername();
    if (!user) return;
    const store = this.getUsersStore();
    if (!store[user]) {
      store[user] = { password: '', completed: [] };
    }
    if (!store[user].completed.includes(missionId)) {
      store[user].completed.push(missionId);
      this.saveUsersStore(store);
    }
  }

  resetProgress(): void {
    const user = this.getActiveUsername();
    if (!user) return;
    const store = this.getUsersStore();
    if (store[user]) {
      store[user].completed = [];
      this.saveUsersStore(store);
    }
  }

  getLevelTitle(xp: number): string {
    if (xp >= 1200) return 'Nivel 5: Maestro Investigador';
    if (xp >= 800) return 'Nivel 4: Arquitecto Web';
    if (xp >= 600) return 'Nivel 3: Desarrollador Novel';
    if (xp >= 200) return 'Nivel 2: Aprendiz Técnico';
    return 'Nivel 1: Explorador PIS I';
  }
}