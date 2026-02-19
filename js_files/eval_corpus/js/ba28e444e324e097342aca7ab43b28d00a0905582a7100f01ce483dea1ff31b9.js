
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = `
FuzzerInjectionPoint(2);
    +0;
FuzzerInjectionPoint(3);
`;
FuzzerInjectionPoint(4);
try { BigUint64Array.from(v2); } catch (e) {}
FuzzerInjectionPoint(5);