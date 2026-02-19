
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = Float32Array.prototype;
FuzzerInjectionPoint(2);
function f4(a5) {
FuzzerInjectionPoint(3);
    return -16;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
v3.valueOf = f4;
FuzzerInjectionPoint(6);
const v7 = new Float32Array(113);
FuzzerInjectionPoint(7);
v7[47] = v7;
FuzzerInjectionPoint(8);
v7[15] = 16;
FuzzerInjectionPoint(9);
v7.toSorted();
FuzzerInjectionPoint(10);