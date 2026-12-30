# HindiDocs • Kruti Dev 010 ↔ Unicode

हिन्दी के पुराने कृतिदेव दस्तावेज़ों के सादे पाठ को यूनिकोड में बदलें या यूनिकोड से कृतिदेव कोड बनाएँ। फ़ाइलें एक साथ रखें और index.html ब्राउज़र में खोलें। दिशा चुनें, पाठ डालें और **बदलें** दबाएँ। नेटवर्क या खाते की जरूरत नहीं है।

## Offline use

Open index.html alongside converter.js. Choose a direction, paste plain text and convert. For example, विद्यालय maps to fo|ky;. Apply Kruti Dev 010 in your editor to display the encoded output. Fonts are not included.

## Tests and integration

Run `node test.cjs` with Node.js 24. No packages required.

```js
const { encode, decode } = require('./converter.js')
console.log(encode('भारत'))
console.log(decode('Hkkjr'))
```

## Limits / सीमाएँ

Decode only legacy Hindi runs. Latin letters share codes with Kruti Dev, so separate English, URLs and identifiers before decoding. Formatting is not preserved. Check punctuation, dates, conjuncts and names against the original. This is a basic extract from HindiDocs, without dictionary review or Word integration.

सुधार के लिए मूल पाठ, प्राप्त परिणाम और अपेक्षित परिणाम का छोटा काल्पनिक उदाहरण दें। किसी छात्र या कर्मचारी की व्यक्तिगत जानकारी साझा न करें।

## License

License selection is pending. No open-source license has been granted yet.
