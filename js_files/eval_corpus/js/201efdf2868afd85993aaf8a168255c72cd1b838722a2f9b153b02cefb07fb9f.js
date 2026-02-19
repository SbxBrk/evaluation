
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = /xyz??/udgy.source;
FuzzerInjectionPoint(2);
function F2(a4, a5, a6) {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
function f7(a8) {
FuzzerInjectionPoint(6);
    eval(v1);
FuzzerInjectionPoint(7);
    return F2;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
F2.constructor = f7;
FuzzerInjectionPoint(10);
const v11 = F2.constructor;
FuzzerInjectionPoint(11);
try { v11(v11, F2, v1, F2); } catch (e) {}
FuzzerInjectionPoint(12);