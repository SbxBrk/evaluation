
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-2147483647];
FuzzerInjectionPoint(2);
function F1(a3, a4) {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    Object.defineProperty(a3, "size", { value: v0 });
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
new F1(F1);
FuzzerInjectionPoint(7);
const v7 = new Set(v0);
FuzzerInjectionPoint(8);
try { v7.isDisjointFrom(F1); } catch (e) {}
FuzzerInjectionPoint(9);