
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F3(a5, a6, a7, a8) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    try { new a5(4096, this, 2393); } catch (e) {}
FuzzerInjectionPoint(4);
    ("undefined").constructor.fromCharCode(1, 2393, F3, a8, a7, 1255570057).normalize();
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
new F3(F3);
FuzzerInjectionPoint(7);