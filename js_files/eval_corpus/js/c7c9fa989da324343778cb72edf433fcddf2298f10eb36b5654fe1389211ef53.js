
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    return a1;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v4 = new Uint32Array(f0);
FuzzerInjectionPoint(5);
v4.constructor = Uint8Array;
FuzzerInjectionPoint(6);
v4.slice();
FuzzerInjectionPoint(7);