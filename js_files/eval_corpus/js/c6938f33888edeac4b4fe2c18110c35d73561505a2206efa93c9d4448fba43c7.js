
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = `
FuzzerInjectionPoint(2);
    /(\xed\xb0\x80)\x01/dvi;
FuzzerInjectionPoint(3);
`;
FuzzerInjectionPoint(4);
try { (-6).toLocaleString(v1); } catch (e) {}
FuzzerInjectionPoint(5);