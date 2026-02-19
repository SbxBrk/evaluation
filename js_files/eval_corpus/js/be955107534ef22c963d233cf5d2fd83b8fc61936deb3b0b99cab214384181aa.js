
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = BigInt(1.7976931348623157e+308);
FuzzerInjectionPoint(2);
const v5 = new BigUint64Array(2997);
FuzzerInjectionPoint(3);
v5.indexOf(v2);
FuzzerInjectionPoint(4);