
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3) {
FuzzerInjectionPoint(2);
    return 153;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
Float32Array.valueOf = f2;
FuzzerInjectionPoint(5);
Math.atan2(Float32Array, 58610);
FuzzerInjectionPoint(6);