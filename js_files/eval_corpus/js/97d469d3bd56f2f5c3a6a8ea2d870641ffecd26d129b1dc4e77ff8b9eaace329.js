
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    function f3(a4) {
FuzzerInjectionPoint(3);
        return f3;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    f3(f0);
FuzzerInjectionPoint(6);
    f3();
FuzzerInjectionPoint(7);
    %OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(8);
    return f3();
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v8 = f0();
FuzzerInjectionPoint(11);
f0(v8, v8);
FuzzerInjectionPoint(12);