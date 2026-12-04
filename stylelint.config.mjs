/** @type {import('stylelint').Config} */
export default {
  rules: {
    'declaration-property-value-allowed-list': [
      {
        border: ['/^var\\(--(?:hair|edge|heavy)\\)$/', '0', 'none'],
        'border-top': ['/^var\\(--(?:hair|edge|heavy)\\)$/', '0', 'none'],
        'border-right': ['/^var\\(--(?:hair|edge|heavy)\\)$/', '0', 'none'],
        'border-bottom': ['/^var\\(--(?:hair|edge|heavy)\\)$/', '0', 'none'],
        'border-left': ['/^var\\(--(?:hair|edge|heavy)\\)$/', '0', 'none'],
        'box-shadow': [
          'none',
          'var(--shadow-raised)',
          'var(--btn-shadow)',
          'var(--btn-shadow-hover)',
          'var(--btn-shadow-press)',
        ],
      },
    ],
  },
};
