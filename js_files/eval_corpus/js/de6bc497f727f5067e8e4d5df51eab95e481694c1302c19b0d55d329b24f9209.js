
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v4 = new F0(F0, F0);
FuzzerInjectionPoint(5);
new Uint8Array();
FuzzerInjectionPoint(6);
const v10 = constructor().performance;
FuzzerInjectionPoint(7);
v10.measureMemory(v4, F0, v10, constructor);
FuzzerInjectionPoint(8);
gc();
FuzzerInjectionPoint(9);