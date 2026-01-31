import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.module';
import { FlexLayoutModule } from '@angular/flex-layout';

// componenets
import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { environment } from '../environments/environment';
import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';
import { LoginComponent } from './pages/login/login.component';
import { ForgotPasswordComponent } from './pages/forgot-password/forgot-password.component';
import { FullScreenDashboardComponent } from './pages/full-screen-dashboard/full-screen-dashboard.component';
import { FullScreenTestComponent } from './pages/full-screen-test/full-screen-test.component';
import { HomeComponent } from './pages/home/home.component';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { TestComponent } from './pages/test/test.component';
import { FullScreenComponent } from './pages/full-screen/full-screen.component';
import { BwfmCopyrightComponent } from './bwfm/comps/bwfm-copyright/bwfm-copyright.component';

// other modules starts
// import { AvatarModule } from 'ngx-avatar';
// other modules ends

//Angular Material Components
import { MatMomentDateModule, MAT_MOMENT_DATE_ADAPTER_OPTIONS } from '@angular/material-moment-adapter';
import { MatBadgeModule } from '@angular/material/badge';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatInputModule } from '@angular/material/input';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatRadioModule } from '@angular/material/radio';
import { MatSelectModule } from '@angular/material/select';
import { MatSliderModule } from '@angular/material/slider';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatMenuModule } from '@angular/material/menu';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatListModule } from '@angular/material/list';
import { MatGridListModule } from '@angular/material/grid-list';
import { MatCardModule } from '@angular/material/card';
import { MatStepperModule } from '@angular/material/stepper';
import { MatTabsModule } from '@angular/material/tabs';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatDialogModule } from '@angular/material/dialog';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MatTableModule } from '@angular/material/table';
import { MatSortModule } from '@angular/material/sort';
import { MatPaginatorModule } from '@angular/material/paginator';
import { RegisterComponent } from './pages/register/register.component';
import { HeaderComponent } from './bwfm/comps/header/header.component';
import { FooterComponent } from './bwfm/comps/footer/footer.component';
import { SidenavComponent } from './bwfm/comps/sidenav/sidenav.component';
import { CopyrightComponent } from './bwfm/comps/copyright/copyright.component';
import { MyProductsComponent } from './pages/my-products/my-products.component';
import { ServiceHistoryComponent } from './pages/service-history/service-history.component';
import { PlacesComponent } from './pages/places/places.component';
import { AddressesComponent } from './pages/addresses/addresses.component';
import { ContactsComponent } from './pages/contacts/contacts.component';
import { MyProfileComponent } from './pages/my-profile/my-profile.component';
import { ChangePasswordComponent } from './pages/change-password/change-password.component';
import { HelpSupportComponent } from './pages/help-support/help-support.component';
import { ServiceRequestComponent } from './pages/service-request/service-request.component';
import { MsgComponent } from './bwfm/comps/msg/msg.component';
import { AppInfoInterceptor } from './intercepters/app-info.interceptor';
import { ConfirmComponent } from './bwfm/comps/confirm/confirm.component';
import { SpeakToResolveComponent } from './pages/speak-to-resolve/speak-to-resolve.component';
import { ChatPageComponent } from './pages/chat-page/chat-page.component';
import { AddressFormComponent } from './pages/components/address-form/address-form.component';
import { PlaceFormComponent } from './pages/components/place-form/place-form.component';
import { ContactFormComponent } from './pages/components/contact-form/contact-form.component';
import { ProductFormComponent } from './pages/components/product-form/product-form.component';
import { ServiceReqFormComponent } from './pages/components/service-req-form/service-req-form.component';
import { ItemAddressComponent } from './pages/components/item-address/item-address.component';
import { ItemPlaceComponent } from './pages/components/item-place/item-place.component';
import { ItemContactComponent } from './pages/components/item-contact/item-contact.component';
import { ItemProductComponent } from './pages/components/item-product/item-product.component';
import { ItemSrvReqComponent } from './pages/components/item-srv-req/item-srv-req.component';
import { CreateNewRequestComponent } from './pages/components/create-new-request/create-new-request.component';
import { SpeechToTextComponent } from './comps/speech-to-text/speech-to-text.component';
import { SurveyComponent } from './pages/survey/survey.component';
import { ImgBtnComponent } from './bwfm/comps/img-btn/img-btn.component';
import { ProductFormNewComponent } from './pages/components/product-form-new/product-form-new.component';
import { ServiceReqWoProdComponent } from './pages/components/service-req-wo-prod/service-req-wo-prod.component';
import { CreateNewRequestWoProdComponent } from './pages/components/create-new-request-wo-prod/create-new-request-wo-prod.component';
import { ChatWithSupportComponent } from './pages/chat-with-support/chat-with-support.component';
import { ChatWithDispatcherComponent } from './pages/chat-with-dispatcher/chat-with-dispatcher.component';
import { ChatWithEngineerComponent } from './pages/chat-with-engineer/chat-with-engineer.component';
import { ChatCoreChatHeaderComponent } from './pages/components/chat-core/chat-core-chat-header/chat-core-chat-header.component';
import { ChatCoreComponent } from './pages/components/chat-core/chat-core.component';

@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,
    ForgotPasswordComponent,
    FullScreenDashboardComponent,
    FullScreenTestComponent,
    HomeComponent,
    DashboardComponent,
    TestComponent,
    FullScreenComponent,
    BwfmCopyrightComponent,
    RegisterComponent,
    HeaderComponent,
    FooterComponent,
    SidenavComponent,
    CopyrightComponent,
    MyProductsComponent,
    ServiceHistoryComponent,
    PlacesComponent,
    AddressesComponent,
    ContactsComponent,
    MyProfileComponent,
    ChangePasswordComponent,
    HelpSupportComponent,
    ServiceRequestComponent,
    MsgComponent,
    ConfirmComponent,
    SpeakToResolveComponent,
    ChatPageComponent,
    AddressFormComponent,
    PlaceFormComponent,
    ContactFormComponent,
    ProductFormComponent,
    ServiceReqFormComponent,
    ItemAddressComponent,
    ItemPlaceComponent,
    ItemContactComponent,
    ItemProductComponent,
    ItemSrvReqComponent,
    CreateNewRequestComponent,
    SpeechToTextComponent,
    SurveyComponent,
    ImgBtnComponent,
    ProductFormNewComponent,
    ServiceReqWoProdComponent,
    CreateNewRequestWoProdComponent,
    ChatWithSupportComponent,
    ChatWithDispatcherComponent,
    ChatWithEngineerComponent,
    ChatCoreChatHeaderComponent,
    ChatCoreComponent

  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule,
    FlexLayoutModule,
    // other modules
    // material components starts
    MatBadgeModule,
    MatButtonModule,
    MatCheckboxModule,
    MatInputModule,
    MatAutocompleteModule,
    MatDatepickerModule,
    MatMomentDateModule,
    MatFormFieldModule,
    MatRadioModule,
    MatSelectModule,
    MatSliderModule,
    MatSlideToggleModule,
    MatMenuModule,
    MatSidenavModule,
    MatToolbarModule,
    MatListModule,
    MatGridListModule,
    MatCardModule,
    MatStepperModule,
    MatTabsModule,
    MatExpansionModule,
    MatButtonToggleModule,
    MatChipsModule,
    MatIconModule,
    MatProgressSpinnerModule,
    MatProgressBarModule,
    MatDialogModule,
    MatTooltipModule,
    MatSnackBarModule,
    MatTableModule,
    MatSortModule,
    MatPaginatorModule,
    // material components ends
  ],
  providers: [
    { provide: HTTP_INTERCEPTORS, useClass: AppInfoInterceptor, multi: true },
    { provide: MAT_MOMENT_DATE_ADAPTER_OPTIONS, useValue: { useUtc: true } },
  ],
  bootstrap: [AppComponent],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class AppModule { }
