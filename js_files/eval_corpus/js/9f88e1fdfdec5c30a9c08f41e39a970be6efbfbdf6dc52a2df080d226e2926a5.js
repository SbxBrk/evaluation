
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C3 extends F0 {

}
FuzzerInjectionPoint(6);
const v7 = new Uint8ClampedArray(4096);
FuzzerInjectionPoint(7);
new Float32Array(F0, ...v7, 4096, C3);