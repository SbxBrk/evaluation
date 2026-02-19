
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = Float32Array.prototype;
FuzzerInjectionPoint(2);
function f3(a4) {
FuzzerInjectionPoint(3);
    return -16;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
v2.valueOf = f3;
FuzzerInjectionPoint(6);
const v6 = new Float32Array(113);
FuzzerInjectionPoint(7);
v6[47] = v6;
FuzzerInjectionPoint(8);
v6[15] = v6;
FuzzerInjectionPoint(9);
v6.toSorted();
FuzzerInjectionPoint(10);