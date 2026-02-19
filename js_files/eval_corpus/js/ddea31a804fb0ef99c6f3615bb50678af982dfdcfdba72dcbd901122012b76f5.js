
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [8];
FuzzerInjectionPoint(2);
const v2 = `
FuzzerInjectionPoint(3);
    /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(4);
`;
FuzzerInjectionPoint(5);
const v5 = JSON.stringify(v1, v1, v2);
FuzzerInjectionPoint(6);
v5.match(v5);
FuzzerInjectionPoint(7);