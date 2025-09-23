import { Component, signal } from '@angular/core';
import { ActivatedRoute, NavigationEnd, Router, RouterLink, RouterLinkActive, RouterModule, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';

@Component({
  selector: 'app-root',
  imports: [RouterModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  pageTitle = signal('NHẬN BỆNH');

  constructor(private router: Router, private route: ActivatedRoute) {
    this.router.events.pipe(
      filter(e => e instanceof NavigationEnd)
    ).subscribe(() => {
      const deepest = this.getDeepest(this.route);
      const t = deepest?.snapshot.data?.['title'] as string | undefined;
      this.pageTitle.set(t || 'NHẬN BỆNH');
    });
  }

  private getDeepest(ar: ActivatedRoute): ActivatedRoute | null {
    let r: ActivatedRoute | null = ar.firstChild ?? null;
    while (r?.firstChild) r = r.firstChild;
    return r ?? ar;
  }
}
