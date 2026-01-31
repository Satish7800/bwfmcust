import { ServiceRequestComponent } from './pages/service-request/service-request.component';
import { HelpSupportComponent } from './pages/help-support/help-support.component';
import { ChangePasswordComponent } from './pages/change-password/change-password.component';
import { MyProfileComponent } from './pages/my-profile/my-profile.component';
import { AddressesComponent } from './pages/addresses/addresses.component';
import { PlacesComponent } from './pages/places/places.component';
import { ServiceHistoryComponent } from './pages/service-history/service-history.component';
import { MyProductsComponent } from './pages/my-products/my-products.component';
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuard } from './guards/auth.guard';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { ForgotPasswordComponent } from './pages/forgot-password/forgot-password.component';
import { HomeComponent } from './pages/home/home.component';
import { LoginComponent } from './pages/login/login.component';
import { RegisterComponent } from './pages/register/register.component';
import { TestComponent } from './pages/test/test.component';
import { PrefetchDataResolver } from './resolvers/prefetch-data.resolver';
import { ContactsComponent } from './pages/contacts/contacts.component';
import { SpeakToResolveComponent } from './pages/speak-to-resolve/speak-to-resolve.component';
import { ChatWithDispatcherComponent } from './pages/chat-with-dispatcher/chat-with-dispatcher.component';
import { ChatWithEngineerComponent } from './pages/chat-with-engineer/chat-with-engineer.component';
import { ChatWithSupportComponent } from './pages/chat-with-support/chat-with-support.component';

const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'forgot-password', component: ForgotPasswordComponent },
  { path: 'register/:id', component: RegisterComponent },
  {
    path: 'home',
    component: HomeComponent,
    canActivate: [AuthGuard],
    resolve: { preFetch: PrefetchDataResolver },
    children: [
      { path: '', component: DashboardComponent },
      { path: 'speak', component: SpeakToResolveComponent },
      { path: 'dashboard', component: DashboardComponent },
      { path: 'service', component: ServiceRequestComponent },
      { path: 'my-products', component: MyProductsComponent },
      { path: 'service-history', component: ServiceHistoryComponent },
      { path: 'places', component: PlacesComponent },
      { path: 'addresses', component: AddressesComponent },
      { path: 'contacts', component: ContactsComponent },
      { path: 'my-profile', component: MyProfileComponent },
      { path: 'change-password', component: ChangePasswordComponent },
      { path: 'support', component: HelpSupportComponent },
      { path: 'test', component: TestComponent },
      { path: 'chat-with-dispatcher', component: ChatWithDispatcherComponent },
      { path: 'chat-with-engineer', component: ChatWithEngineerComponent },
      { path: 'chat-with-support', component: ChatWithSupportComponent },
    ],
  },
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: '**', component: LoginComponent },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule { }
