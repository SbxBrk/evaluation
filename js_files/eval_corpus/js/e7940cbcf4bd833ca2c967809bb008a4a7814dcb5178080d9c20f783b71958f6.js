
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = 268435441n !== 268435441n;
FuzzerInjectionPoint(2);
const v3 = !v2;
FuzzerInjectionPoint(3);
const v5 = new Float32Array(65535);
FuzzerInjectionPoint(4);
function f6(a7, a8) {
FuzzerInjectionPoint(5);
    a8.toExponential(v3);
FuzzerInjectionPoint(6);
    return v2;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
v5["find"](f6);
FuzzerInjectionPoint(9);