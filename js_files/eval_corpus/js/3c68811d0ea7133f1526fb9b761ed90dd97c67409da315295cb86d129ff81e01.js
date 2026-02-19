
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new BigInt64Array(256);
FuzzerInjectionPoint(2);
const v4 = ({}).constructor;
FuzzerInjectionPoint(3);
v4.getOwnPropertyNames(v4);
FuzzerInjectionPoint(4);
v4.values(v2);
FuzzerInjectionPoint(5);