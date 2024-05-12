import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
type Color = 'dark' | 'light';
type State = 'horizontal' | 'vertical';

@Component({
    selector: 'dsm-divider',
    templateUrl: './divider.component.html',
    styleUrls: ['./divider.component.scss']
})
export class DividerComponent implements OnInit {
    @Input() state: State = 'horizontal';
    @Input() color: Color = 'dark';

    constructor() { }

    ngOnInit(): void {
    }

}
