import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Assistances } from './assistances';

describe('Assistances', () => {
  let component: Assistances;
  let fixture: ComponentFixture<Assistances>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Assistances],
    }).compileComponents();

    fixture = TestBed.createComponent(Assistances);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
