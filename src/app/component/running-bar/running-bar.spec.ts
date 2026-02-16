import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RunningBar } from './running-bar';

describe('RunningBar', () => {
  let component: RunningBar;
  let fixture: ComponentFixture<RunningBar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RunningBar]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RunningBar);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
