
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F2(a4, a5, a6, a7) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    a7++;
FuzzerInjectionPoint(4);
    a7++;
FuzzerInjectionPoint(5);
    ("undefined").constructor.fromCharCode(1, 4294967296, F2, a7).localeCompare();
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
new F2(F2, 3953, 4294967296, 3953);
FuzzerInjectionPoint(8);