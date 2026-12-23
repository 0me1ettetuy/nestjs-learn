import { AppService } from './app.service';

describe('AppService', () => {
  it('returns the root response', () => {
    expect(new AppService().getHello()).toEqual({ message: 'some text!' });
  });
});
