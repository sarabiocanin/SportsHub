import { Router } from '@angular/router';

export function navigateToHome(router: Router): void {
  const loggedUser = localStorage.getItem('loggedUser');

  if (!loggedUser) {
    router.navigate(['/']);
    return;
  }

  const user = JSON.parse(loggedUser);

  if (user.type === 'sportista') {
    router.navigate(['/sportista']);
  } else if (user.type === 'zaposleni') {
    router.navigate(['/zaposleni']);
  } else {
    router.navigate(['/']);
  }
}
