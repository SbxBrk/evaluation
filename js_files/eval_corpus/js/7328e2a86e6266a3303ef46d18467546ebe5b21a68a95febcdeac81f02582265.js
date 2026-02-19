
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new SharedArrayBuffer(1073741823);
FuzzerInjectionPoint(2);
const v6 = new BigUint64Array(v4, BigUint64Array, 65535);
FuzzerInjectionPoint(3);
v6.indexOf(9007199254740991n);
FuzzerInjectionPoint(4);