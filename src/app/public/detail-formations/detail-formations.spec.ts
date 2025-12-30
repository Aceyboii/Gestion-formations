import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DetailFormations } from './detail-formations';

describe('DetailFormations', () => {
  let component: DetailFormations;
  let fixture: ComponentFixture<DetailFormations>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DetailFormations]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DetailFormations);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
