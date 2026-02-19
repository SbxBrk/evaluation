
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
gc({});
FuzzerInjectionPoint(2);
function F3(a5, a6, a7) {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    const v9 = new Date();
FuzzerInjectionPoint(5);
    v9.toLocaleDateString(Date);
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
new F3();
FuzzerInjectionPoint(8);