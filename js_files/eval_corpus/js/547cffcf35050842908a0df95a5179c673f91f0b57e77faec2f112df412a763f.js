
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 5;
FuzzerInjectionPoint(2);
v0--;
FuzzerInjectionPoint(3);
const v3 = new BigUint64Array(v0);
FuzzerInjectionPoint(4);
v3.toSorted();
FuzzerInjectionPoint(5);