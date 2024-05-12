import { Component, Input, OnInit, Output, EventEmitter, ViewChild, TemplateRef } from '@angular/core';
import { Observable } from 'rxjs';
import { ModalService } from './modal.service';

type Size = 'small' | 'large';
@Component({
  selector: 'dsm-modal',
  templateUrl: './modal.component.html',
  styleUrls: ['./modal.component.scss']
})
export class ModalComponent implements OnInit {
  @Input() size: Size;
  @Input() title: string;
  // @Input() content: string;
  @Output() close = new EventEmitter<boolean>()
  @Input() show: boolean = true;
  // @Input() linkButtonLabel: string;
  // @Input() confirmButtonLabel: string;
  // @Input() cancelButtonLabel: string;
  // @Output() linkClicked = new EventEmitter<any>()
  // @Output() confirmClicked = new EventEmitter<any>()
  // @Output() cancelClicked = new EventEmitter<any>()
  @ViewChild('content', { static: false }) content!: TemplateRef<string>;
  // @Input() showLinkButton: boolean;
  // display$: Observable<'open' | 'close'>;

  constructor(private modalService: ModalService) { }

  ngOnInit(): void {
    // this.display$ = this.modalService.watch();
  }

  ngOnChanges() {
    // if (this.show == true) {
    //   this.modalService.open()
    // }
  }

  closeModal() {
    this.show = false;
    this.close.emit(this.show)
    // this.modalService.close();
  }

  // handleBtnLink(e) {
  //   // console.log("clicked", e);
  //   this.linkClicked.emit(e);
  // }

  // handleBtnSecondary(e) {
  //   // console.log("clicked", e);
  //   this.cancelClicked.emit(false);
  // }

  // handleBtnConfirm(e) {
  //   console.log("clicked", e);
  //   this.confirmClicked.emit(true);
  // }

}
