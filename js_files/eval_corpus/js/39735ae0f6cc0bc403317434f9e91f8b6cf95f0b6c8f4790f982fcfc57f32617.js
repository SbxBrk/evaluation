
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Uint8Array in Uint8Array;
FuzzerInjectionPoint(2);
function F2(a4) {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v8 = new Uint8ClampedArray(4096);
FuzzerInjectionPoint(6);
new Float32Array(F2, ...v8, 4096);
FuzzerInjectionPoint(7);