import { act, type ReactNode } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

vi.mock('@/components/liquid-glass', () => ({
  GlassCard: ({ children }: { children: ReactNode }) => <div>{children}</div>,
  GlassActionButton: ({ children }: { children: ReactNode }) => <button type="button">{children}</button>,
}));

import { AccessRequestForm } from './AccessRequestForm';

describe('AccessRequestForm', () => {
  let container: HTMLDivElement;
  let root: Root;

  beforeEach(async () => {
    Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true });
    container = document.createElement('div');
    document.body.append(container);
    document.documentElement.dataset.theme = 'dark';
    root = createRoot(container);
    await act(async () => {
      root.render(<AccessRequestForm locale="es" />);
    });
  });

  afterEach(async () => {
    await act(async () => {
      root.unmount();
    });
    container.remove();
    delete document.documentElement.dataset.theme;
    Reflect.deleteProperty(globalThis, 'IS_REACT_ACT_ENVIRONMENT');
  });

  it('preserves all entered values when theme and locale change', async () => {
    const fill = (selector: string, value: string) => {
      const field = container.querySelector<HTMLInputElement | HTMLTextAreaElement>(selector);
      if (!field) throw new Error(`Missing form field: ${selector}`);
      const prototype = field instanceof HTMLTextAreaElement
        ? HTMLTextAreaElement.prototype
        : HTMLInputElement.prototype;
      const setter = Object.getOwnPropertyDescriptor(prototype, 'value')?.set;
      setter?.call(field, value);
      field.dispatchEvent(new Event('input', { bubbles: true }));
    };

    await act(async () => {
      fill('input[name="name"]', 'Alex Rivera');
      fill('input[name="email"]', 'alex@example.com');
      fill('input[name="company"]', 'Anclora');
      fill('textarea[name="message"]', 'Please keep this text.');
    });

    await act(async () => {
      document.documentElement.dataset.theme = 'light';
      await Promise.resolve();
    });

    await act(async () => {
      root.render(<AccessRequestForm locale="en" />);
    });

    expect(container.querySelector<HTMLInputElement>('input[name="name"]')?.value).toBe('Alex Rivera');
    expect(container.querySelector<HTMLInputElement>('input[name="email"]')?.value).toBe('alex@example.com');
    expect(container.querySelector<HTMLInputElement>('input[name="company"]')?.value).toBe('Anclora');
    expect(container.querySelector<HTMLTextAreaElement>('textarea[name="message"]')?.value).toBe('Please keep this text.');
  });
});
