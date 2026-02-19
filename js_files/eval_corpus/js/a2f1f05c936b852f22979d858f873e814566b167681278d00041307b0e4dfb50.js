
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v2 = /[x]/vgiy.source;
FuzzerInjectionPoint(4);
function F3(a5, a6, a7) {
FuzzerInjectionPoint(5);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const t6 = F3.constructor;
FuzzerInjectionPoint(8);
const v9 = t6(v2, C0);
FuzzerInjectionPoint(9);
try { v9(); } catch (e) {}