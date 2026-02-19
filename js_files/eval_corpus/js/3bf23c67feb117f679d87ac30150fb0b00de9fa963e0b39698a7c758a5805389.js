
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v6 = new Uint8ClampedArray(4096);
FuzzerInjectionPoint(5);
new Float32Array(F0, ...v6, 4096);
FuzzerInjectionPoint(6);
new Uint8ClampedArray(536870888);
FuzzerInjectionPoint(7);