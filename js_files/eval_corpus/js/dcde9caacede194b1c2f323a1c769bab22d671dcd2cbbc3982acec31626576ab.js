
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    function f3(a4, a5, a6, a7) {
FuzzerInjectionPoint(3);
        return a6;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    f3.apply(arguments, arguments);
FuzzerInjectionPoint(6);
    return arguments;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f0();
FuzzerInjectionPoint(9);
f0(f0);
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(11);
f0();
FuzzerInjectionPoint(12);