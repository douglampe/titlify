/** @type {import('jest').Config} */
// eslint-disable-next-line no-undef
module.exports = {
  testEnvironment: 'node',
  roots: ['<rootDir>'],
  testMatch: ['**/*.spec.js'],
  collectCoverageFrom: ['lib/**/*.js', '!test/**/*.spec.js'],
   "coveragePathIgnorePatterns": [
        "node_modules"
    ],
  coverageDirectory: '<rootDir>/coverage',
  clearMocks: true,
  restoreMocks: true
};
