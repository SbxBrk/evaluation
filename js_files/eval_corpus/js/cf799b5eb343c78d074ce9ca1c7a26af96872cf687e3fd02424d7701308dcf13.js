
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
++F0;
FuzzerInjectionPoint(5);
const v7 = new Uint8Array(1);
FuzzerInjectionPoint(6);
v7.lastIndexOf(F0);
FuzzerInjectionPoint(7);