import { MSAL_INSTANCE, MsalModule, MsalService } from '@azure/msal-angular';
import { IPublicClientApplication, PublicClientApplication } from '@azure/msal-browser';
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';

declare global {
  interface Window {
    __env: {
      tenant_id: string;
      client_id: string;
    };
  }
}

export function MSALInstanceFactory(): IPublicClientApplication {

  return new PublicClientApplication({
    auth: {
      clientId: window.__env.client_id,
      authority: `https://login.microsoftonline.com/${window.__env.tenant_id}`,
      redirectUri: 'http://localhost:3000'
    }
  })
} 

@NgModule({
  declarations: [
    AppComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    MsalModule
  ],
  providers: [
    {
    provide: MSAL_INSTANCE,
    useFactory: MSALInstanceFactory,
  },
  MsalService 
  ],  
  bootstrap: [AppComponent]
})
export class AppModule { }