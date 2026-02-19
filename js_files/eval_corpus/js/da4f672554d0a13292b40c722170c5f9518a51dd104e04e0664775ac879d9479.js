
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    %OptimizeFunctionOnNextCall(undefined);
FuzzerInjectionPoint(3);
    const v4 = arguments.length;
FuzzerInjectionPoint(4);
    function f5(a6, a7, a8, a9) {
FuzzerInjectionPoint(5);
        [-57015,41037,-16,-2];
FuzzerInjectionPoint(6);
        return v4;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    f5(a1, v4);
FuzzerInjectionPoint(9);
    return f0;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v12 = f0();
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(14);
f0(v12);
FuzzerInjectionPoint(15);