
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1(a3, a4) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    const t2 = a3.split.constructor;
FuzzerInjectionPoint(4);
    t2();
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
new F1("-5");
FuzzerInjectionPoint(7);
new F1("-5");
FuzzerInjectionPoint(8);