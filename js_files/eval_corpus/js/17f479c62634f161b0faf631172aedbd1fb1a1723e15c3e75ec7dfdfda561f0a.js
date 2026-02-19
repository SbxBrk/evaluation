
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [];
FuzzerInjectionPoint(2);
v1[9] >>= -906896.2202682509;
FuzzerInjectionPoint(3);
const v2 = `
FuzzerInjectionPoint(4);
    /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(5);
`;
FuzzerInjectionPoint(6);
JSON.stringify(v1, v1, v2);
FuzzerInjectionPoint(7);