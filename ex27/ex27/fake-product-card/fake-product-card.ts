import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FakeProductService } from '../../services/fake-product.service';
import { IFakeProduct } from '../../interfaces/FakeProduct';

@Component({
  selector: 'app-fake-product-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './fake-product-card.html',
  styleUrls: ['./fake-product-card.css']
})
export class FakeProductCardComponent implements OnInit {

  data: IFakeProduct[] = [];
  errMessage = '';

  constructor(private service: FakeProductService) {}

  ngOnInit(): void {
    this.service.getFakeProductData().subscribe({
      next: (res: IFakeProduct[]) => {
        this.data = res;
        console.log('EX27 DATA:', res);
      },
      error: (err: any) => {
        this.errMessage = err.message;
      }
    });
  }
}
