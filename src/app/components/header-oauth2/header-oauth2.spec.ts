import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HeaderOauth2 } from './header-oauth2';

describe('HeaderOauth2', () => {
  let component: HeaderOauth2;
  let fixture: ComponentFixture<HeaderOauth2>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HeaderOauth2]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HeaderOauth2);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
