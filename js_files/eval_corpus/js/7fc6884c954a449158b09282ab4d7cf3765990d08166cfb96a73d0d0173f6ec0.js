
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F2(a4, a5) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    const v6 = a5.constructor;
FuzzerInjectionPoint(4);
    try { v6(v6); } catch (e) {}
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
new F2(Date, Set);
FuzzerInjectionPoint(7);