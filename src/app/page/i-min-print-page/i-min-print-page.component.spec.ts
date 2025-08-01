import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IMinPrintPageComponent } from './i-min-print-page.component';

describe('IMinPrintPageComponent', () => {
  let component: IMinPrintPageComponent;
  let fixture: ComponentFixture<IMinPrintPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [IMinPrintPageComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IMinPrintPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
