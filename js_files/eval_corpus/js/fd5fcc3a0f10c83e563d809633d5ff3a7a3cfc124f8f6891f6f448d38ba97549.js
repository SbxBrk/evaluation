
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v2 = { __proto__: F0 };
FuzzerInjectionPoint(5);
const v4 = this.console;
FuzzerInjectionPoint(6);
const v5 = v4.groupEnd();
FuzzerInjectionPoint(7);
try { v4.assert(v5, v2); } catch (e) {}
FuzzerInjectionPoint(8);