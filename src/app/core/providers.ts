import { provideHttpClient, withFetch, withInterceptors } from '@angular/common/http';
import { EnvironmentProviders, Provider } from '@angular/core';
import { httpErrorInterceptor } from './interceptors/http-error.interceptor';

export const CORE_PROVIDERS: Array<Provider | EnvironmentProviders> = [
    provideHttpClient(withFetch(), withInterceptors([httpErrorInterceptor])),
];
