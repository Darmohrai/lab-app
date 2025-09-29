import { expect } from 'chai';
import { Library } from '../src/library';

describe('Library class', () => {
  it('should add a book', () => {
    const lib = new Library();
    lib.add({ title: 'Test', author: 'Author' });
    expect(lib.getAll()).to.have.lengthOf(1);
  });
});
