
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new Uint16Array(128);
FuzzerInjectionPoint(2);
const v5 = { [128]: 1, ...v4, [3660]: 3660 };
FuzzerInjectionPoint(3);
const v6 = { ...v5 };
FuzzerInjectionPoint(4);