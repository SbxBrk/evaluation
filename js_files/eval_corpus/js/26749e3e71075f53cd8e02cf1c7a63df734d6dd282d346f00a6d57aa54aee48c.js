
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
const v2 = [C1,-55711,-55711];
FuzzerInjectionPoint(4);
const v5 = new Float32Array(113);
FuzzerInjectionPoint(5);
v5.set(v2);
FuzzerInjectionPoint(6);
v5.toSorted();