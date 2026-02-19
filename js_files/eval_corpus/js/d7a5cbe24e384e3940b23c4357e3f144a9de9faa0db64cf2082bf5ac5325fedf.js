
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1(a3, a4, a5) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    const v7 = new Date();
FuzzerInjectionPoint(4);
    v7.toLocaleDateString(a5, a4);
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
try { new F1(F1, null); } catch (e) {}
FuzzerInjectionPoint(7);