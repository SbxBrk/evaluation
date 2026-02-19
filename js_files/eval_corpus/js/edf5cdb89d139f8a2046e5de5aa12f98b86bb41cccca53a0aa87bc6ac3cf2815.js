
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
const v2 = delete C1.POSITIVE_INFINITY;
FuzzerInjectionPoint(4);
Uint32Array[2] = 143;
FuzzerInjectionPoint(5);
Uint32Array[1] = v2;
FuzzerInjectionPoint(6);
const v5 = new Float32Array(Uint32Array);
FuzzerInjectionPoint(7);
v5.toSorted();