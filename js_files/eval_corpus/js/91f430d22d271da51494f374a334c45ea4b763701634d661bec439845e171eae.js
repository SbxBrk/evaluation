
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1(a3, a4, a5, a6) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    const v11 = ("undefined").constructor.fromCharCode(1, 2393).normalize();
FuzzerInjectionPoint(4);
    v11.normalize(a6, F1, 1, 2393, v11);
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
new F1();
FuzzerInjectionPoint(7);