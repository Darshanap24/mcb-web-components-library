import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormControl, Validators } from '@angular/forms';

@Component({
  selector: 'dsm-survey',
  templateUrl: './survey.component.html',
  styleUrls: ['./survey.component.scss']
})
export class SurveyComponent implements OnInit {
  @Input() feedbackMsg = new FormControl('')

  @Input() ratings: any = [];
  showThankyou: boolean;
  selectedEmoji: any = {};
  //   feedbackQuestions: [
  //     {
  //         questionLabel: '',
  //         ratingType: 'emoji',
  //         value: '',
  //     }
  // ]

  @Output() feedBackForm = new EventEmitter()
  showModal: boolean = true;

  constructor() { }

  ngOnInit(): void {
  }

  selectFeedback(item: any) {
    this.selectedEmoji = item
  }


  submitForm() {
    if (this.selectedEmoji && this.selectedEmoji.title) {
      this.showThankyou = true;
      this.feedBackForm.emit({ selected: this.selectedEmoji.title, message: this.feedbackMsg.value })
    } else {
      this.showThankyou = false
    }
  }

  closeModal() {
    this.showModal = false
  }
}
