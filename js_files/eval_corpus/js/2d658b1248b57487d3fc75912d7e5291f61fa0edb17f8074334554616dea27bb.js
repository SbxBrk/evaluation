
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = `
FuzzerInjectionPoint(2);
    /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(3);
    ("10000").matchAll(v1);
FuzzerInjectionPoint(4);
`;
FuzzerInjectionPoint(5);
eval(v1);
FuzzerInjectionPoint(6);