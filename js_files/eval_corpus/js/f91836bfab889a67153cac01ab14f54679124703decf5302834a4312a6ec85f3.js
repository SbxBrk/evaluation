
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [5.0,-4.0];
FuzzerInjectionPoint(2);
const v4 = new SharedArrayBuffer(174);
FuzzerInjectionPoint(3);
const v6 = new Int16Array(v4);
FuzzerInjectionPoint(4);
v6.copyWithin(v1, 4.877368760043101);
FuzzerInjectionPoint(5);