import { Routes } from '@angular/router';
import { loadRemoteModule } from '@angular-architects/native-federation';
import { HomeComponent } from './features/home/home.component';
import { RemoteFallbackComponent } from './core/components/remote-fallback/remote-fallback.component';

export const routes: Routes = [
  {
    path: '',
    component: HomeComponent,
  },
  {
    path: 'orders',
    loadChildren: () =>
      loadRemoteModule('mfe-orders', './Routes')
        .then((m) => m.routes)
        .catch((err) => {
          console.error('Failed to load mfe-orders remote:', err);
          return [{ path: '', component: RemoteFallbackComponent }];
        }),
  },
];
