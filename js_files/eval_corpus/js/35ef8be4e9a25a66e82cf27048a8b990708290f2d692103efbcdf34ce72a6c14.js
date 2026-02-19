
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new SharedArrayBuffer(1073741823);
FuzzerInjectionPoint(2);
const v5 = new BigUint64Array(v3, BigUint64Array, 65535);
FuzzerInjectionPoint(3);
v5.fill(475400744n).lastIndexOf(475400744n);
FuzzerInjectionPoint(4);