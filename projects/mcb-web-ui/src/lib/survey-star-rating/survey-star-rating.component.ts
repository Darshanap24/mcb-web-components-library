import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormControl, Validators } from '@angular/forms';

@Component({
  selector: 'dsm-survey-star-rating',
  templateUrl: './survey-star-rating.component.html',
  styleUrls: ['./survey-star-rating.component.scss']
})
export class SurveyStarRatingComponent implements OnInit {
  @Input() feedbackMsg = new FormControl('')

  @Input() ratings: any = [];
  selectedRate: any = {};
  showModal: boolean = true;
  showThankyou: boolean;

  @Input() options: any = []

  @Output() feedBackForm = new EventEmitter()
  selectedTags: any = [];

  constructor() {

  }

  ngOnInit() {
    this.ratings = [
      {
        id: 1,
        selectedIcon: 'assets/images/star-filled.svg',
        unselectedIcon: 'assets/images/star-outlined.svg',
        value: 1,
        checked: false
      },
      {
        id: 2,
        selectedIcon: 'assets/images/star-filled.svg',
        unselectedIcon: 'assets/images/star-outlined.svg',
        value: 2,
        checked: false
      },
      {
        id: 3,
        selectedIcon: 'assets/images/star-filled.svg',
        unselectedIcon: 'assets/images/star-outlined.svg',
        value: 3,
        checked: false
      },
      {
        id: 4,
        selectedIcon: 'assets/images/star-filled.svg',
        unselectedIcon: 'assets/images/star-outlined.svg',
        value: 4,
        checked: false
      },
      {
        id: 5,
        selectedIcon: 'assets/images/star-filled.svg',
        unselectedIcon: 'assets/images/star-outlined.svg',
        value: 5,
        checked: false
      },
    ];
  }
  selectFeedback(index: any) {
    let number = index;
    this.ratings.map((i: any) => i.checked = false)

    for (var i = 0; i <= number; i++) {
      this.ratings[i].checked = true;
    }
  }

  submitForm() {
    let rate = this.ratings.filter(i => i.checked == true)
    this.showThankyou = true;
    this.feedBackForm.emit({ rates: rate.length, message: this.feedbackMsg.value, improvements: this.selectedTags.join(',') })
    console.log("Feedback form ", { rates: rate.length, message: this.feedbackMsg.value, improvements: this.selectedTags.join(',') });
  }

  selectTags(tag: any) {
    console.log("EVENT", tag)
    if (tag.isSelected) {
      this.selectedTags.push(tag.text)
    } else {
      let idx = this.selectedTags.findIndex(i => i === tag.text)

      if (idx != -1) {
        this.selectedTags.splice(idx, 1)
      }
    }

  }

  closeModal() {
    this.showModal = false
  }
}
