
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [9,39991,10];
FuzzerInjectionPoint(2);
const v3 = new Float64Array(113);
FuzzerInjectionPoint(3);
v3.set(v1);
FuzzerInjectionPoint(4);
v3.toSorted();
FuzzerInjectionPoint(5);