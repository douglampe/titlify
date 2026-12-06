const titlify = require ('../lib/index.js');

const shortWords = ['A', 'AN', 'THE',
      'FOR', 'AND', 'NOR', 'BUT', 'OR', 'YET', 'SO',
      'AT', 'BY', 'FOR', 'IN', 'OF', 'ON', 'TO', 'UP', 'VIA'];

describe('#titlify', () => {
  it.each([
    { input: 'this is a test', output: 'This Is A Test' },
    { input: 'this-is-a-test', output: 'This Is A Test' },
    { input: 'this\\is/a.test', output: 'This Is A Test' },
    { input: 'this-is-A-TEST', output: 'This Is a Test', forceLowerCase: true },
    { input: 'this-is-a-TEST', output: 'This Is A TEST', forceLowerCase: false },
    { 
      input: 'these-are-short-words-' + shortWords.join('-'), 
      output: 'These Are Short Words a an the for and nor but or yet so at by for in of on to up via', 
      forceLowerCase: true
    },
  ])('should return $output given $input with forceLowerCase = $forceLowerCase', (params) => {
    expect(titlify(params.input, params.forceLowerCase)).toEqual(params.output);
  });
});