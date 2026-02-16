import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AvailableChats } from './available-chats';

describe('AvailableChats', () => {
  let component: AvailableChats;
  let fixture: ComponentFixture<AvailableChats>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AvailableChats]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AvailableChats);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
