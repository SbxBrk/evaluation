
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float32Array(2);
FuzzerInjectionPoint(2);
v2[1] = v2;
FuzzerInjectionPoint(3);
const v3 = `
FuzzerInjectionPoint(4);
    /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(5);
`;
FuzzerInjectionPoint(6);
JSON.stringify(v2, 2, v3);
FuzzerInjectionPoint(7);