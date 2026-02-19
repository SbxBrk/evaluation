
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = `
FuzzerInjectionPoint(2);
    new BigInt64Array(/\u{12345}\u{23456}/dvi);
FuzzerInjectionPoint(3);
`;
FuzzerInjectionPoint(4);
try { JSON.parse(v1); } catch (e) {}
FuzzerInjectionPoint(5);