
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = `
FuzzerInjectionPoint(2);
    /[\xe2\x81\xa3]abc|def|ghi/dvi;
FuzzerInjectionPoint(3);
`;
FuzzerInjectionPoint(4);
try { JSON.parse(v1, Uint8Array); } catch (e) {}
FuzzerInjectionPoint(5);