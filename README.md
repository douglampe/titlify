# titlify
> Tiny module to parse various strings into words and capitalize the first letter of each word.

## Installation

```sh
$ npm install --save titlify
```

## Usage

### titlify(input, forceLowerCase) 

**Parameters**

**input**: `string`, String to parse.

**forceLowerCase**: `bool`, Specify true in order to force all letters after first letter of word to lowercase or false
(default) to keep existing casing after first letter. If true, also forces the following short words to lowercase:

- Articles: a, an, the
- Coordinating conjunctions: for, and, nor, but, or, yet, so
- Short prepositions: at, by, for, in, of, on, to, up, via

```js
var titlify = require('titlify');

titlify('somewhere-over-the-rainbow'); // returns "Somewhere Over The Rainbow" 

titlify('somewhere over the rainbow'); // returns "Somewhere Over The Rainbow" 

titlify('somewhere/over/the.rainbow'); // returns "Somewhere Over The Rainbow"

titlify('SomeWhere-OVER-the-RainBow'); // returns "ShomeWhere OVER The RainBow" 

titlify('SomeWhere-OVER-THE-RainBow', true); // returns "Shomewhere Over the Rainbow" 

titlify('SomeWhere-OVER-the-RainBow', false); // returns "ShomeWhere OVER The RainBow" 

```
## License

MIT © [Doug Lampe](http://www.douglampe.com)