import { afterEach, expect, it, rstest } from '@rstest/core';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import Component from '../src/component/Component';

afterEach(() => {
  cleanup();
  rstest.restoreAllMocks();
});

it('renders and interacts with both federated buttons', () => {
  const log = rstest.spyOn(console, 'log').mockImplementation(() => {});
  const error = rstest.spyOn(console, 'error').mockImplementation(() => {});

  render(<Component />);

  fireEvent.click(screen.getByRole('button', { name: 'Federated button' }));
  expect(log).toHaveBeenCalledTimes(1);
  expect(error).not.toHaveBeenCalled();

  fireEvent.click(screen.getByRole('button', { name: 'Another federated button' }));
  expect(log).toHaveBeenCalledTimes(1);
  expect(error).toHaveBeenCalledTimes(1);
});
