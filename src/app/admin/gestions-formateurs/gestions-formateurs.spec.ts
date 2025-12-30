import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GestionsFormateurs } from './gestions-formateurs';
describe('GestionsFormateurs', () => {
  let component: GestionsFormateurs;
  let fixture: ComponentFixture<GestionsFormateurs>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GestionsFormateurs]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GestionsFormateurs);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
