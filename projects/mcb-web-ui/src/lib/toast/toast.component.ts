import { animate, state, style, transition, trigger } from '@angular/animations';
import { Component, Input, OnInit, Output, EventEmitter, OnChanges } from '@angular/core';

type Status = 'info' | 'warning' | 'success' | 'danger';
type Positions = 'bottomLeft' | 'topLeft' | 'bottomRight' | 'topRight' | 'bottomCenter' | 'topCenter';

@Component({
    selector: 'dsm-toast',
    templateUrl: './toast.component.html',
    styleUrls: ['./toast.component.scss'],
    animations: [
        trigger('fade',
            [
                state('show', style({
                    opacity: 1
                })),
                state('hide', style({
                    opacity: 0
                })),
                transition('hide => show', animate('0.5s ease')),
                transition('show => hide', animate('0.5s ease'))
            ]
        )
    ]
})
export class ToastComponent implements OnInit, OnChanges {

    @Input() status: Status;
    @Input() showIcon: boolean;
    @Input() message: string;
    iconUrl: string;
    @Input() position: Positions;
    @Output() dismiss = new EventEmitter<boolean>()
    @Input() showToast: boolean;
    timer: any;
    constructor() { }

    ngOnInit(): void {
    }

    ngOnChanges(): void {
        if (this.status == 'info') {
            this.iconUrl = 'assets/icons/Info_24px_1_Outlined.svg';
        } else if (this.status == 'warning') {
            this.iconUrl = 'assets/icons/warning_24px_1_Outlined.svg';
        } else if (this.status == 'success') {
            this.iconUrl = 'assets/icons/success_24px_1_Outlined.svg';
        } else if (this.status == 'danger') {
            this.iconUrl = 'assets/icons/danger_24px_1_Outlined.svg';
        }

        if (this.showToast == true) {
            this.timer = setTimeout(() => {
                this.showToast = false;
                clearTimeout(this.timer)
            }, 3000)
        } else {
            this.showToast = false
        }
    }

}
