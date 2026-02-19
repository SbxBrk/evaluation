
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f2(a3, a4, a5, a6) {
FuzzerInjectionPoint(5);
    a5.c = F0;
FuzzerInjectionPoint(6);
    return a3;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f2(F0, F0, F0);
FuzzerInjectionPoint(9);
Math.toString = f2;
FuzzerInjectionPoint(10);
try { Math.expm1(Math); } catch (e) {}
FuzzerInjectionPoint(11);