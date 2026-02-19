
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F3(a5, a6, a7) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    ([Float32Array,Float32Array]).flat(3732).fill(a7);
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
new F3(3732, 256, 3732);
FuzzerInjectionPoint(6);
const v13 = new ArrayBuffer();
FuzzerInjectionPoint(7);
try { v13.resize(3732); } catch (e) {}
FuzzerInjectionPoint(8);