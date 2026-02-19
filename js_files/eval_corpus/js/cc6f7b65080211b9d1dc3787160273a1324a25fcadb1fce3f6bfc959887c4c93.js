
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1(a3, a4) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    ("p").replace(a3 >> a3);
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
new F1(-12537n);
FuzzerInjectionPoint(6);