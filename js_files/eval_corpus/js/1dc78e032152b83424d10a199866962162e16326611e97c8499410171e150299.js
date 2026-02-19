
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1(a3) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v7 = new Uint8ClampedArray(4096);
FuzzerInjectionPoint(5);
new Float32Array(F1, ...v7, 4096);
FuzzerInjectionPoint(6);
function f9() {
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f9 >= 512;
FuzzerInjectionPoint(9);