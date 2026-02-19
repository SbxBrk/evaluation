
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    function f3() {
FuzzerInjectionPoint(4);
        return a2;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    f3();
FuzzerInjectionPoint(7);
    f3();
FuzzerInjectionPoint(8);
    %OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(9);
    f3();
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
new F0(F0);
FuzzerInjectionPoint(12);
new F0(F0);
FuzzerInjectionPoint(13);