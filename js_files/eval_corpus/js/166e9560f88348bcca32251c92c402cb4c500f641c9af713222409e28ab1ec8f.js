
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
Uint32Array[1] = delete C0.c;
FuzzerInjectionPoint(4);
const v4 = new Float32Array(Uint32Array);
FuzzerInjectionPoint(5);
v4.toSorted();