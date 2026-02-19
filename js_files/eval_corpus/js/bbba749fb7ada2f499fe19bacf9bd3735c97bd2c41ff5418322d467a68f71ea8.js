
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    function f3(a4) {
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    f3();
FuzzerInjectionPoint(6);
    f3();
FuzzerInjectionPoint(7);
    %OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(8);
    f3();
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
new F0();
FuzzerInjectionPoint(11);
new F0();
FuzzerInjectionPoint(12);