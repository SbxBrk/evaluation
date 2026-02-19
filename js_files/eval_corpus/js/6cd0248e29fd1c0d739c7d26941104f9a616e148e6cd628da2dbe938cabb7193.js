
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 {

}
FuzzerInjectionPoint(3);
const v3 = [C2,-55711,-55711,-9223372036854775807,-55711];
FuzzerInjectionPoint(4);
const v6 = new Float32Array(113);
FuzzerInjectionPoint(5);
v6.set(v3);
FuzzerInjectionPoint(6);
v6.toSorted();