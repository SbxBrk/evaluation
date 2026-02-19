
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function F2(a4, a5) {
FuzzerInjectionPoint(5);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
    a5 ** a5;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
try { new F2(f0, 1137335585n); } catch (e) {}
FuzzerInjectionPoint(9);