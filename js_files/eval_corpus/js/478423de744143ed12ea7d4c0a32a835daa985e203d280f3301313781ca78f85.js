
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v3 = new Uint32Array();
FuzzerInjectionPoint(5);
v3.copyWithin(f0, Infinity);
FuzzerInjectionPoint(6);