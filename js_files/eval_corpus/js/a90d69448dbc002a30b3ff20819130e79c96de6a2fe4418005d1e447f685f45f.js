
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = `
FuzzerInjectionPoint(2);
    const v1 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(3);
    constructor().unescape().indexOf(v1);
FuzzerInjectionPoint(4);
`;
FuzzerInjectionPoint(5);
eval(v0);
FuzzerInjectionPoint(6);