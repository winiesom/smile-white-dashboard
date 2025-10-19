/** @type {import('ts-jest').JestConfigWithTsJest} */
module.exports = {
    preset: 'ts-jest',
    testEnvironment: 'node', // we test reducers/thunks/utilities — node is fine
    moduleNameMapper: {
      '^@/(.*)$': '<rootDir>/src/$1',
    },    
    setupFilesAfterEnv: ['<rootDir>/jest.setup.ts'],
    testPathIgnorePatterns: ['/node_modules/', '/.next/'],
  };
  