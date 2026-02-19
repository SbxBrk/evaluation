
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    class C4 {

    }
FuzzerInjectionPoint(5);
    ("0A").match(C4);
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
new F0(F0, F0);