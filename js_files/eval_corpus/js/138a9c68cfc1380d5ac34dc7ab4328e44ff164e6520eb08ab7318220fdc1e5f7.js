
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const t0 = (-65536 == -65536).constructor;
FuzzerInjectionPoint(2);
const v4 = new t0(Int16Array);
FuzzerInjectionPoint(3);
const v5 = `
FuzzerInjectionPoint(4);
    /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(5);
`;
FuzzerInjectionPoint(6);
JSON.stringify(v4, v4, v5);
FuzzerInjectionPoint(7);