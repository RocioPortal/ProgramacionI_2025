import { Component, ChangeDetectionStrategy, ChangeDetectorRef, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrls: ['./navbar.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Navbar implements OnInit {
  sinLeer = 0;

  constructor(private http: HttpClient, private auth: AuthService,
    private router: Router, private cambios: ChangeDetectorRef) {}

  ngOnInit(): void {
    if (!this.auth.isLoggedIn()) return;
    const id = this.auth.getUserId();

    this.http.get<any[]>(`http://127.0.0.1:5000/usuarios/${id}/notificaciones`,
      { headers: { Authorization: `Bearer ${this.auth.getToken()}` } })
      .subscribe({
        next: avisos => {
          const clave = `ultimoAviso_${id}`; // último aviso que vio este usuario
          const visto = Number(localStorage.getItem(clave) || 0);

          if (this.router.url.includes('/cliente/notificaciones')) {
            localStorage.setItem(clave, String(avisos[0]?.id_notificaciones || visto));
            this.sinLeer = 0;
          } else {
            this.sinLeer = avisos.filter(a => a.id_notificaciones > visto).length;
          }
          this.cambios.markForCheck(); // refresca el menú
        },
        error: err => {
          // El backend avisa que la cuenta está suspendida: se cierra la sesión
          if (err.error?.bloqueado) {
            this.auth.logout();
            alert('Tu cuenta fue bloqueada. Comunicate con la rotisería.');
            this.router.navigate(['/login']);
          }
        }
      });
  }
}