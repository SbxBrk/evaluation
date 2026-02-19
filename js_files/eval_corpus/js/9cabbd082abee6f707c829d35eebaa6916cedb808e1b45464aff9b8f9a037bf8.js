
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = `
FuzzerInjectionPoint(2);
    /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(3);
`;
FuzzerInjectionPoint(4);
const v2 = v0.trimEnd();
FuzzerInjectionPoint(5);
v2.toLowerCase(v2);
FuzzerInjectionPoint(6);