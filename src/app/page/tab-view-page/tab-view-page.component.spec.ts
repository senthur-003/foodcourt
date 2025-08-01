import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TabViewPageComponent } from './tab-view-page.component';

describe('TabViewPageComponent', () => {
  let component: TabViewPageComponent;
  let fixture: ComponentFixture<TabViewPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [TabViewPageComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TabViewPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
