
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int32Array(3137);
FuzzerInjectionPoint(2);
function f4() {
FuzzerInjectionPoint(3);
    return 3137;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
Float32Array.toString = f4;
FuzzerInjectionPoint(6);
v2.lastIndexOf(Float32Array - Float32Array);
FuzzerInjectionPoint(7);