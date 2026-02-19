
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F2(a4, a5, a6) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    try { this.__defineSetter__(Uint8ClampedArray, a4); } catch (e) {}
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
new F2(10);
FuzzerInjectionPoint(6);