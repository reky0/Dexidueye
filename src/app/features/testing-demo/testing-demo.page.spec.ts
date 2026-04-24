import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TestingDemoPage } from './testing-demo.page';

describe('TestingDemoPage', () => {
  let component: TestingDemoPage;
  let fixture: ComponentFixture<TestingDemoPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(TestingDemoPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
