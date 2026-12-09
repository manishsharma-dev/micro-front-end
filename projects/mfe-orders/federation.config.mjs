import {
  withNativeFederation,
  fromPackageJson,
  mappingsFromWorkspace,
} from '@angular-architects/native-federation/config';

export default withNativeFederation({
  name: 'mfe-orders',

  exposes: {
    './Routes': './projects/mfe-orders/src/app/app.routes.ts',
  },

  shared: fromPackageJson().patch(['@angular/*'], { includeSecondaries: { keepAll: true } }),

  sharedMappings: mappingsFromWorkspace({ singleton: true }).get(),

  skip: ['rxjs/ajax', 'rxjs/fetch', 'rxjs/testing', 'rxjs/webSocket'],

  features: {
    denseChunking: true,
    denseExternals: true,
    strictImports: false,
  },
});