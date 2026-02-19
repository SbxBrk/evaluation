
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = /abc?/musg.source;
FuzzerInjectionPoint(2);
function F2(a4, a5, a6) {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
function f7(a8) {
FuzzerInjectionPoint(6);
    return eval(v1);
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
F2.constructor = f7;
FuzzerInjectionPoint(9);
const v11 = F2.constructor;
FuzzerInjectionPoint(10);
try { v11(); } catch (e) {}
FuzzerInjectionPoint(11);