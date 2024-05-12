import { Component, Input, OnChanges, OnInit } from '@angular/core';

@Component({
  selector: 'dsm-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss']
})
export class FooterComponent implements OnInit, OnChanges {
  @Input() variant: FooterVariants = 'default';

  showLogo = true;
  telephone = '+230 202 6060';
  mailTo = 'contact@mcb.mu';

  default_links: any;

  // footerHeight = document.getElementById('footer').offsetHeight;

  @Input() socialMediaLinks: SocialMediaLinks;

  constructor() {
    this.default_links = [
      {
        id: 1,
        name: 'Privacy & Security',
      },
      {
        id: 2,
        name: 'Terms of Use',
      },
      {
        id: 3,
        name: 'Help',
      },
      {
        id: 4,
        name: 'FAQs',
      },
    ]
  }

  ngOnInit(): void {
  }

  ngOnChanges(): void {
    this.showLogo = this.variant !== 'copyrights';
  }

}

type FooterVariants = 'default' | 'copyrights' | 'contact-details';
type SocialMediaLinks = [
  {
    label: String,
    link: String
  }
];
