
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v4 = new Int8Array();
FuzzerInjectionPoint(5);
try { v4.__defineGetter__(2147483649, F0); } catch (e) {}
FuzzerInjectionPoint(6);