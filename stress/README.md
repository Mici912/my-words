# Bulgarian stress dictionary

Where the stress falls in about 405,000 Bulgarian word forms. It is the `stress-dict.txt` of [bulgarian-accenter](https://github.com/noomorph/bulgarian-accenter), unchanged except that it is split into one file per first letter.

- **Licence:** Mozilla Public License 1.1, in `LICENSE-MPL-1.1.txt`.
- **Word list:** БГ Офис, Радостин Раднев, https://bgoffice.sourceforge.net/
- **Stress marks:** Речко, https://rechnik.chitanka.info/
- **Derived forms and file format:** bulgarian-accenter, Yaroslav Serhieiev

Each line is `<shared><rest>:<offsets>`. The first character says how many letters are shared with the word before it (character code minus 48), and each offset is the place right after a stressed vowel. `;` instead of `:` marks a stress that was worked out from other forms of the word.
