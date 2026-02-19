
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [255,536870889,-2147483648,-11];
FuzzerInjectionPoint(2);
const v3 = new Int32Array(213);
FuzzerInjectionPoint(3);
v3.set(v0);
FuzzerInjectionPoint(4);
v3["sort"]();
FuzzerInjectionPoint(5);