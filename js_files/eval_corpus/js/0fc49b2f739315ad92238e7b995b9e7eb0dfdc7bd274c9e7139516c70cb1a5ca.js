
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 256;
FuzzerInjectionPoint(2);
v0++;
FuzzerInjectionPoint(3);
const v4 = new BigUint64Array(v0);
FuzzerInjectionPoint(4);
v4[15] = -49207n;
FuzzerInjectionPoint(5);
v4.toSorted();
FuzzerInjectionPoint(6);