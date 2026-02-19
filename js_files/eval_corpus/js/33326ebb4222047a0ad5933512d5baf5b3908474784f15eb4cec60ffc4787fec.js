
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F2(a4, a5, a6, a7) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    ("undefined").constructor.fromCharCode(1, 2393, 64213).normalize().normalize(a5, F2);
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
new F2();
FuzzerInjectionPoint(6);