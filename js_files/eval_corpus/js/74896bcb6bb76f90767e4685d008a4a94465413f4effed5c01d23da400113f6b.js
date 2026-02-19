
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    function f3(a4, a5, a6) {
FuzzerInjectionPoint(4);
        Array.map = this;
FuzzerInjectionPoint(5);
        Array.map;
FuzzerInjectionPoint(6);
        return F0;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    f3(f3, F0, a2);
FuzzerInjectionPoint(9);
    f3();
FuzzerInjectionPoint(10);
    %OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(11);
    f3();
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
new F0();
FuzzerInjectionPoint(14);