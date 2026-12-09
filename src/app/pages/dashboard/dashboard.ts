import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { PraxisService } from '../../services/praxis';
import { CourseInfoData, CourseSectionId, WeeklyModule } from '../../models/mission.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class DashboardComponent {
  username = '';
  courseInfo: CourseInfoData;
  modules: WeeklyModule[] = [];
  activeSectionId: CourseSectionId = 'inicio';
  completedWeeks: CourseSectionId[] = [];

  selectedOptionIndex: number | null = null;
  feedbackMessage = '';
  feedbackSuccess = false;

  constructor(private praxisService: PraxisService, private router: Router) {
    const active = this.praxisService.getActiveUsername();
    if (!active) {
      this.router.navigate(['/login']);
    }

    this.username = active || 'Estudiante';
    this.courseInfo = this.praxisService.courseInfo;
    this.modules = this.praxisService.modules;
    this.refreshState();
  }

  get weeklyMissions(): WeeklyModule[] {
    return this.modules.filter((m) => m.weekNumber !== null);
  }

  get currentModule(): WeeklyModule {
    return this.modules.find((m) => m.id === this.activeSectionId) || this.modules[0];
  }

  get totalXp(): number {
    return this.completedWeeks.length * 150;
  }

  get maxXp(): number {
    return this.weeklyMissions.length * 150;
  }

  get progressPercent(): number {
    if (!this.weeklyMissions.length) return 0;
    return Math.round((this.completedWeeks.length / this.weeklyMissions.length) * 100);
  }

  get levelTitle(): string {
    return this.praxisService.getLevelTitle(this.totalXp);
  }

  refreshState(): void {
    this.completedWeeks = this.praxisService.getCompletedWeeks();
  }

  selectSection(id: CourseSectionId): void {
    this.activeSectionId = id;
    this.selectedOptionIndex = null;
    this.feedbackMessage = '';
    this.feedbackSuccess = false;
  }

  isCompleted(id: CourseSectionId): boolean {
    return this.completedWeeks.includes(id);
  }

  submitAnswer(optionIndex: number): void {
    const mod = this.currentModule;
    if (mod.weekNumber === null) return;

    this.selectedOptionIndex = optionIndex;

    if (optionIndex === mod.correctIndex) {
      this.feedbackSuccess = true;
      this.feedbackMessage = `¡Excelente! Completaste ${mod.navLabel} y sumaste +${mod.xpReward} XP.`;
      this.praxisService.completeWeek(mod.id);
      this.refreshState();
    } else {
      this.feedbackSuccess = false;
      this.feedbackMessage = 'Aún no coincide. Revisa los objetivos y contenidos de la semana e inténtalo de nuevo.';
    }
  }

  resetDemo(): void {
    this.praxisService.resetProgress();
    this.selectedOptionIndex = null;
    this.feedbackMessage = '';
    this.refreshState();
  }

  logout(): void {
    this.praxisService.logout();
    this.router.navigate(['/login']);
  }
}