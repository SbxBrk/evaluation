
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F2(a4) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
new Uint8ClampedArray(838247058);
FuzzerInjectionPoint(5);
const v8 = new Uint8ClampedArray(54109);
FuzzerInjectionPoint(6);
new F2(1073741823, ...v8);
FuzzerInjectionPoint(7);