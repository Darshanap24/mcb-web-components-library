import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import {
  FullscreenOverlayContainer,
  OverlayContainer,
  OverlayModule
} from '@angular/cdk/overlay';

import { ButtonComponent } from './button/button.component';
import { AlertComponent } from './alert/alert.component';
import { TypographyComponent } from './typography/typography.component';
import { ToolTipComponent } from './tool-tip/tool-tip.component';
import { ToastComponent } from './toast/toast.component';
import { TextareaComponent } from './textarea/textarea.component';
import { TagComponent } from './tag/tag.component';
import { SearchComponent } from './search/search.component';
import { RadioButtonComponent } from './radio-button/radio-button.component';
import { ProgressBarComponent } from './progress-bar/progress-bar.component';
import { PasswordComponent } from './password/password.component';
import { PaginationComponent } from './pagination/pagination.component';
import { ModalComponent } from './modal/modal.component';
import { LoginPageComponent } from './login-page/login-page.component';
import { LoaderComponent } from './loader/loader.component';
import { InputBaseComponent } from './input-base/input-base.component';
import { InputComponent } from './input/input.component';
import { HeaderComponent } from './header/header.component';
import { FooterComponent } from './footer/footer.component';
import { EmptyStateComponent } from './empty-state/empty-state.component';
import { DropdownComponent } from './dropdown/dropdown.component';
import { DividerComponent } from './divider/divider.component';
import { CheckboxComponent } from './checkbox/checkbox.component';
import { CardComponent } from './card/card.component';
import { BadgeComponent } from './badge/badge.component';
import { AvatarsComponent } from './avatars/avatars.component';
import { StepperComponent } from './stepper/stepper.component';
import { ProgressWithPercentageComponent } from './progress-with-percentage/progress-with-percentage.component';
import { DatepickerComponent } from './datepicker/datepicker.component';

import { AllowOnlyDateDirective } from '../directives/allowOnlyDate.directive';
import { OnlyNumberDirective } from '../directives/allowOnlyNumbers.directive';
import { SwitchComponent } from './switch/switch.component';
import { CreditCardDetailsComponent } from './credit-card-details/credit-card-details.component';
import { GridComponent } from './grid/grid.component';
import { AnatomyComponent } from './anatomy/anatomy.component';
import { CollapsibleComponent } from './collapsible/collapsible.component';
import { SurveyComponent } from './survey/survey.component';
import { SurveyStarRatingComponent } from './survey-star-rating/survey-star-rating.component';
import { FlagSelectComponent } from './flag-select/flag-select.component';
import { SelectWithInputComponent } from './select-with-input/select-with-input.component';
import { SingleColumnLayoutComponent } from './single-column-layout/single-column-layout.component';
import { TwoColumnLayoutComponent } from './two-column-layout/two-column-layout.component';
import { SideBarComponent } from './side-bar/side-bar.component';
import { TableComponent } from './table/table.component';
import { CardWithImageComponent } from './card-with-image/card-with-image.component';
import { DropdownOverlayComponent } from './dropdown-overlay/dropdown-overlay.component';
import { DropdownTriggerForDirective } from './dropdown-overlay/dropdown-trigger-for.directive';
import { TabComponent } from './tab/tab.component';
import { TabBodyComponent } from './tab/tab-body.component';
import { TabItemComponent } from './tab/tab-item.component';
import { TabLabelComponent } from './tab/tab-label.component';
import { TabLabelWBadgeComponent } from './tab/tab-label-w-badge.component';
import { TabModule } from './tab/tab.module';

@NgModule({
  declarations: [
    ButtonComponent,
    AlertComponent,
    AvatarsComponent,
    BadgeComponent,
    CardComponent,
    CheckboxComponent,
    DividerComponent,
    DropdownComponent,
    EmptyStateComponent,
    FooterComponent,
    HeaderComponent,
    InputComponent,
    InputBaseComponent,
    LoaderComponent,
    LoginPageComponent,
    ModalComponent,
    PaginationComponent,
    PasswordComponent,
    ProgressBarComponent,
    RadioButtonComponent,
    SearchComponent,
    TagComponent,
    TextareaComponent,
    ToastComponent,
    ToolTipComponent,
    TypographyComponent,
    StepperComponent,
    ProgressWithPercentageComponent,
    DatepickerComponent,
    OnlyNumberDirective,
    AllowOnlyDateDirective,
    SwitchComponent,
    CreditCardDetailsComponent,
    GridComponent,
    AnatomyComponent,
    CollapsibleComponent,
    SurveyComponent,
    SurveyStarRatingComponent,
    FlagSelectComponent,
    SelectWithInputComponent,
    SingleColumnLayoutComponent,
    TwoColumnLayoutComponent,
    SideBarComponent,
    TableComponent,
    CardWithImageComponent,
    DropdownOverlayComponent,
    DropdownTriggerForDirective
  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    OverlayModule,
    TabModule
  ],
  exports: [
    ButtonComponent,
    AlertComponent,
    AvatarsComponent,
    BadgeComponent,
    CardComponent,
    CheckboxComponent,
    DividerComponent,
    DropdownComponent,
    EmptyStateComponent,
    FooterComponent,
    HeaderComponent,
    InputComponent,
    InputBaseComponent,
    LoaderComponent,
    LoginPageComponent,
    ModalComponent,
    PaginationComponent,
    PasswordComponent,
    ProgressBarComponent,
    RadioButtonComponent,
    SearchComponent,
    TagComponent,
    TextareaComponent,
    ToastComponent,
    ToolTipComponent,
    TypographyComponent,
    StepperComponent,
    ProgressWithPercentageComponent,
    DatepickerComponent,
    OnlyNumberDirective,
    AllowOnlyDateDirective,
    GridComponent,
    AnatomyComponent,
    CollapsibleComponent,
    SwitchComponent,
    SingleColumnLayoutComponent,
    TwoColumnLayoutComponent,
    SideBarComponent,
    CardWithImageComponent,
    DropdownOverlayComponent,
    DropdownTriggerForDirective
  ],
  providers: [
    { provide: OverlayContainer, useClass: FullscreenOverlayContainer }
  ]
})
export class McbWebUiModule {}
