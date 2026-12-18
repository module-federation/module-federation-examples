const config = {
  verbose: true,
  testEnvironment: 'jsdom',
  moduleNameMapper: {
    'Remote/Button': '<rootDir>/../remote/src/components/Button',
  },
  transform: {
    '^.+\\.tsx?$': [
      'ts-jest',
      { tsconfig: { paths: { 'Remote/Button': ['../remote/src/components/Button'] } } },
    ],
  },
  testMatch: ['**/__tests__/**/*.[jt]s?(x)'],
};

module.exports = config;
