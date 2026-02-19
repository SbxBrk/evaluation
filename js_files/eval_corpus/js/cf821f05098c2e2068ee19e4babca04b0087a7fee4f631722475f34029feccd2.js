
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = `
FuzzerInjectionPoint(2);
    /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(3);
    /2?/dvgi;
FuzzerInjectionPoint(4);
`;
FuzzerInjectionPoint(5);
const t4 = JSON.stringify;
FuzzerInjectionPoint(6);
t4(v0);
FuzzerInjectionPoint(7);