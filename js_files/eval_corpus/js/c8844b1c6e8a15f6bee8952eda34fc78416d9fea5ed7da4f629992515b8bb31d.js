
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f1() {
FuzzerInjectionPoint(3);
        return "p" < "p";
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    %OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(6);
    return f1();
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f0();
FuzzerInjectionPoint(9);
f0();
FuzzerInjectionPoint(10);