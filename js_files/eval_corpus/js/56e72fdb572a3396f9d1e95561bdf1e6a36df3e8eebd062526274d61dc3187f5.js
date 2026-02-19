
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-2,-1582985403,-24374,5,4];
FuzzerInjectionPoint(2);
const v3 = new Int8Array(129);
FuzzerInjectionPoint(3);
v3.toSorted(v3.set(v0));
FuzzerInjectionPoint(4);