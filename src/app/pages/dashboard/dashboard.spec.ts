import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { PraxisService } from '../../services/praxis.service';
import { Mission } from '../../models/mission.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent {
  username = '';
  missions: Mission[] = [];
  completedIds: number[] = [];

  selectedMission: Mission | null = null;
  modalFeedback = '';
  feedbackSuccess = false;

  constructor(private praxisService: PraxisService, private router: Router) {
    const active = this.praxisService.getActiveUsername();
    if (!active) {
      this.router.navigate(['/login']);
      return;
    }
    this.username = active;
    this.missions = this.praxisService.missions;
    this.refreshState();
  }

  refreshState(): void {
    this.completedIds = this.praxisService.getCompletedMissions();
  }

  get totalXp(): number {
    return this.completedIds.length * 200;
  }

  get progressPercent(): number {
    return Math.round((this.completedIds.length / this.missions.length) * 100);
  }

  get levelTitle(): string {
    return this.praxisService.getLevelTitle(this.totalXp);
  }

  isDone(id: number): boolean {
    return this.completedIds.includes(id);
  }

  isNext(index: number): boolean {
    const m = this.missions[index];
    if (this.isDone(m.id)) return false;
    return index === 0 || this.isDone(this.missions[index - 1].id);
  }

  getNodeIcon(index: number): string {
    const m = this.missions[index];
    if (this.isDone(m.id)) return '✓';
    if (this.isNext(index)) return '⚡';
    if (m.id === this.missions.length) return '🎁';
    return '🔒';
  }

  openMission(mission: Mission): void {
    this.selectedMission = mission;
    this.modalFeedback = '';
    this.feedbackSuccess = false;
  }

  closeModal(): void {
    this.selectedMission = null;
  }

  checkAnswer(optionIndex: number): void {
    if (!this.selectedMission) return;

    if (optionIndex === this.selectedMission.correctIndex) {
      this.feedbackSuccess = true;
      this.modalFeedback = `¡Correcto! Has desbloqueado +${this.selectedMission.xp} XP y tu medalla de avance.`;
      this.praxisService.completeMission(this.selectedMission.id);
      this.refreshState();

      setTimeout(() => this.closeModal(), 900);
    } else {
      this.feedbackSuccess = false;
      this.modalFeedback = 'Respuesta incorrecta. Revisa los contenidos del PEA e inténtalo de nuevo.';
    }
  }

  resetDemo(): void {
    this.praxisService.resetProgress();
    this.refreshState();
  }

  logout(): void {
    this.praxisService.logout();
    this.router.navigate(['/login']);
  }
}