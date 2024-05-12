import { HostListener, Injectable } from '@angular/core';

@Injectable()
export class GlobalConstants {
    footerHeight: any;


    @HostListener('window:resize', ['$event'])
    onResize(event: Event) {
        this.footerHeight = document.getElementById('footer').offsetHeight;
    }
}