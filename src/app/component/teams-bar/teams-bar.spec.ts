import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TeamsBar } from './teams-bar';

describe('TeamsBar', () => {
  let component: TeamsBar;
  let fixture: ComponentFixture<TeamsBar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TeamsBar]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TeamsBar);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
