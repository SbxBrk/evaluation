
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [2,-1024];
FuzzerInjectionPoint(2);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(3);
    a4[0] = a4;
FuzzerInjectionPoint(4);
    return Uint32Array;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f2(Uint32Array, Uint32Array);
FuzzerInjectionPoint(7);
f2(v0, v0);
FuzzerInjectionPoint(8);