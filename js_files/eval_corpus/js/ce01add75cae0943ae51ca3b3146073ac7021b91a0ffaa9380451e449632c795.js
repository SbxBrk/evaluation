
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
new F0();
FuzzerInjectionPoint(5);
const v5 = new Date();
FuzzerInjectionPoint(6);
const v7 = WeakMap.constructor;
FuzzerInjectionPoint(7);
try { v7(v5); } catch (e) {}
FuzzerInjectionPoint(8);