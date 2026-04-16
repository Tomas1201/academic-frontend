import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ExamEnroll } from './exam-enroll';

describe('ExamEnroll', () => {
  let component: ExamEnroll;
  let fixture: ComponentFixture<ExamEnroll>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ExamEnroll],
    }).compileComponents();

    fixture = TestBed.createComponent(ExamEnroll);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
