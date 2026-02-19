
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = `
FuzzerInjectionPoint(2);
    /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(3);
`;
FuzzerInjectionPoint(4);
const t3 = JSON.stringify;
FuzzerInjectionPoint(5);
const v4 = t3(v0);
FuzzerInjectionPoint(6);
v4.search(v4);
FuzzerInjectionPoint(7);