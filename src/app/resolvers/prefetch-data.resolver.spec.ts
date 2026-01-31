import { TestBed } from '@angular/core/testing';

import { PrefetchDataResolver } from './prefetch-data.resolver';

describe('PrefetchDataResolver', () => {
  let resolver: PrefetchDataResolver;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    resolver = TestBed.inject(PrefetchDataResolver);
  });

  it('should be created', () => {
    expect(resolver).toBeTruthy();
  });
});
