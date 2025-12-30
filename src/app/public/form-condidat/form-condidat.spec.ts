import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormCondidat } from './form-condidat';

describe('FormCondidat', () => {
  let component: FormCondidat;
  let fixture: ComponentFixture<FormCondidat>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormCondidat]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormCondidat);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
