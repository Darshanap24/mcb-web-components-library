import { Component, EventEmitter, Input, OnChanges, OnInit, Output } from '@angular/core';

type PageVariants = 'dot' | 'number';

@Component({
  selector: 'dsm-pagination',
  templateUrl: './pagination.component.html',
  styleUrls: ['./pagination.component.scss']
})
export class PaginationComponent implements OnInit, OnChanges {
  @Input() showActionButtons: boolean;

  @Input() variant: PageVariants;

  @Input() rowsPerPage: number;

  @Input() pagesToShow: number;

  @Input() rows: number;

  @Output() onChangePage = new EventEmitter<any>();

  showButtons: boolean;
  @Input() totalPages: number;
  @Input() lastPageNumber: number;
  pageNumbers: number[];
  pageNumbersList: any[];

  @Input() currentPage: number;
  @Input() firstPageInTheView: number;

  constructor() {
    this.currentPage = 1;
    this.firstPageInTheView = 1
  }
  ngOnInit() {
  }

  ngOnChanges() {
    if (this.variant != 'dot') {
      this.showButtons = true;
      this.lastPageNumber = this.pagesToShow;
      this.totalPages = Math.ceil(this.rows / this.rowsPerPage);
      this.getPageNumbers()
      this.pageNumbers = this.pageNumbersList && this.pageNumbersList.length > 0 ? this.pageNumbersList[0] : [];
      let pageIndex = this.pageNumbers.findIndex((index: any) => index == this.currentPage)
      this.currentPage = pageIndex != -1 ? this.currentPage : 1;
      this.showActionButtons = this.totalPages <= this.lastPageNumber ? false : true;
      this.onChangePage.emit({ page: this.currentPage, size: this.rowsPerPage });

    } else {
      this.pagesToShow = this.rows;
      this.rowsPerPage = this.rows;
      this.showButtons = false;
      this.totalPages = Math.ceil(this.rows / this.rowsPerPage);
      this.pageNumbers = Array(this.pagesToShow).fill(0).map((_, i) => i);
      this.showActionButtons = false;
      this.onChangePage.emit({ page: this.currentPage, size: this.rowsPerPage });
    }
  }

  getPageNumbers() {
    let pages = Array(this.totalPages).fill(0).map((_, i) => i + 1)

    let splitArr = pages.map((e, i) => {
      return i % this.pagesToShow === 0 ? pages.slice(i, i + this.pagesToShow) : null;
    }).filter(e => { return e; });

    this.pageNumbersList = splitArr;
    console.log("Splitted array", this.pageNumbersList)
  }

  gotoNext() {
    if (this.currentPage !== this.totalPages) {
      this.currentPage++;
    }

    if (this.currentPage <= this.totalPages && this.currentPage > this.lastPageNumber) {
      let pageStart = this.currentPage;
      this.firstPageInTheView = pageStart
      let pageEnd = this.currentPage + (this.pagesToShow - 1);
      this.lastPageNumber = pageEnd
      for (var i = 0; i <= this.pageNumbersList.length; i++) {
        let idx = this.pageNumbersList[i].findIndex((k: any) => k == this.currentPage)
        if (idx != -1) {
          this.pageNumbers = this.pageNumbersList[i]
        }
      }
    }
    this.onChangePage.emit({ page: this.currentPage, size: this.rowsPerPage });
  }

  gotoPrevious() {
    if (this.currentPage !== 1) {
      this.currentPage--;
    }
    if (this.currentPage <= this.totalPages && this.currentPage < this.firstPageInTheView) {
      const pageEnd = this.currentPage;
      this.lastPageNumber = pageEnd;
      const pageStart = pageEnd - (this.pagesToShow - 1);
      this.firstPageInTheView = pageStart;

      for (var i = 0; i <= this.pageNumbersList.length; i++) {
        let idx = this.pageNumbersList[i].findIndex((k: any) => k == this.currentPage)
        if (idx != -1) {
          this.pageNumbers = this.pageNumbersList[i]
        }
      }

      console.log("Page Start : ", pageStart, "Page End : ", pageEnd, this.pageNumbers)

    }
    this.onChangePage.emit({ page: this.currentPage, size: this.rowsPerPage });
  }

  goToFirstPage() {
    this.currentPage = this.firstPageInTheView
    this.onChangePage.emit({ page: this.currentPage, size: this.rowsPerPage });
  }

  goToLastPage() {
    this.currentPage = this.lastPageNumber;
    this.onChangePage.emit({ page: this.currentPage, size: this.rowsPerPage });
  }

  handlePageClick(page) {
    this.currentPage = page;
    this.onChangePage.emit({ page: this.currentPage, size: this.rowsPerPage });
  }

  showNextPageArrow() {
    if (this.pageNumbers.length < this.totalPages) {
      return false;
    } else {
      return true;
    }
  }

}
