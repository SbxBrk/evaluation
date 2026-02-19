
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = `
FuzzerInjectionPoint(2);
    /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(3);
`;
FuzzerInjectionPoint(4);
const v3 = this.Intl;
FuzzerInjectionPoint(5);
const v4 = v3.v8BreakIterator(v3, v3);
FuzzerInjectionPoint(6);
v4.adoptText(v0);
FuzzerInjectionPoint(7);
v4.next();
FuzzerInjectionPoint(8);