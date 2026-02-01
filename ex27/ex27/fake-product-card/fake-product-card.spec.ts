import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FakeProductCard } from './fake-product-card';

describe('FakeProductCard', () => {
  let component: FakeProductCard;
  let fixture: ComponentFixture<FakeProductCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FakeProductCard]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FakeProductCard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
