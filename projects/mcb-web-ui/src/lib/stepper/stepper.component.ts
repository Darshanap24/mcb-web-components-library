import { Component, Input, OnInit, OnChanges, Output, EventEmitter } from '@angular/core';

type Alignment = 'horizontal' | 'vertical'

interface Step {
  stepIndex: number;
  label: string;
  description: string;
  date: Date;
  state: number;
  time: string;
}

@Component({
  selector: 'dsm-stepper',
  templateUrl: './stepper.component.html',
  styleUrls: ['./stepper.component.scss']
})
export class StepperComponent implements OnInit {
  @Output() nextStep = new EventEmitter<any>();
  @Output() prevStep = new EventEmitter<any>();
  @Input() steps: Step[];
  @Input() alignment: Alignment = 'horizontal';
  @Input() currentStep: any;
  stepNumber: any;
  totalSteps: any;
  previousStep: any;

  constructor() { }

  ngOnInit() {
    this.currentStep = this.steps && this.steps.length > 0 ? this.steps[0] : {};
    this.stepNumber = this.steps && this.steps.length > 0 ? this.steps[0].stepIndex : 1;
    this.prevStep.emit(this.currentStep);
  }

  ngOnChanges() {
    this.totalSteps = this.steps && this.steps.length > 0 ? this.steps.length : 0;
    this.currentStep = this.currentStep ? this.currentStep : {};
    this.stepNumber = this.currentStep ? this.currentStep.stepIndex : 1;
    this.nextStep.emit(this.currentStep)
  }

  gotoNextStep() {
    // let stepPosition = step.stepIndex;

    if (this.currentStep.stepIndex < this.totalSteps && this.currentStep.stepIndex < this.steps[this.stepNumber].stepIndex) {
      if (this.currentStep.state != 3) {
        this.currentStep.state += 1;
      } else {
        this.currentStep = this.steps[this.currentStep.stepIndex]
        this.stepNumber = this.currentStep.stepIndex
        this.currentStep.state += 1;
      }
    } else if (this.steps[this.stepNumber - 1].stepIndex == this.currentStep.stepIndex && this.currentStep.state != 3) {
      this.currentStep.state += 1;
    }
    this.nextStep.emit(this.currentStep);
  }

  gotoPrevStep() {
    // let stepPosition = step.stepIndex;

    if (this.currentStep.stepIndex >= 1 && this.steps[this.stepNumber - 1] && this.currentStep.stepIndex == this.steps[this.stepNumber - 1].stepIndex) {
      if (this.currentStep.state != 0) {
        this.currentStep.state -= 1;
      } else {
        this.stepNumber = this.currentStep.stepIndex - 1
        this.currentStep = this.steps[this.stepNumber - 1]
        this.currentStep.state -= 1;
      }
    } else if (this.steps[this.stepNumber - 1].stepIndex == this.currentStep.stepIndex && this.currentStep.state == 3) {
      this.currentStep.state -= 1;
    }
    this.prevStep.emit(this.currentStep);
  }

  reset() {
    this.currentStep = this.steps[0];
    this.stepNumber = 1;
    this.steps.forEach((element) => {
      element.state = 0
    })
    this.nextStep.emit(this.currentStep)
    this.prevStep.emit(this.currentStep);
  }

}
