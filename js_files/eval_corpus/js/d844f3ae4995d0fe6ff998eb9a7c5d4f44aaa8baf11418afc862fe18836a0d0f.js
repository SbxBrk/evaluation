
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = `
FuzzerInjectionPoint(2);
    const v2 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(3);
    v2[v2] = undefined;
FuzzerInjectionPoint(4);
`;
FuzzerInjectionPoint(5);
eval(v1);
FuzzerInjectionPoint(6);