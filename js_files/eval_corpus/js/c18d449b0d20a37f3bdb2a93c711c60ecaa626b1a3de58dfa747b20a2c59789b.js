
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F3(a5, a6, a7, a8) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    a7++;
FuzzerInjectionPoint(4);
    a7++;
FuzzerInjectionPoint(5);
    ("undefined").constructor.fromCharCode(1, 4294967296, F3, a8, a7).normalize();
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
new F3(F3, 268435456, 3953);
FuzzerInjectionPoint(8);