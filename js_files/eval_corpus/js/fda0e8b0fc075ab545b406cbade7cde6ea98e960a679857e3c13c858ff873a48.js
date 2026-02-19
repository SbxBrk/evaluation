
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

}
FuzzerInjectionPoint(3);
const v4 = [C3,-985.6347828116827,-55711,-985.6347828116827];
FuzzerInjectionPoint(4);
const v7 = new Float32Array(113);
FuzzerInjectionPoint(5);
v7[4] = -16;
FuzzerInjectionPoint(6);
v7.set(v4);
FuzzerInjectionPoint(7);
v7.toSorted();