
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = ("63515").constructor;
FuzzerInjectionPoint(2);
const v3 = v2.fromCharCode(undefined);
FuzzerInjectionPoint(3);
v2.fromCodePoint("63515").search(v3);
FuzzerInjectionPoint(4);