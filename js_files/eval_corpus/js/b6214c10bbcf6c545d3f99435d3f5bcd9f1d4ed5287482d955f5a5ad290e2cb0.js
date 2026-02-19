
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = Array(2788);
FuzzerInjectionPoint(2);
function f3(a4) {
FuzzerInjectionPoint(3);
    const v5 = v2[185];
FuzzerInjectionPoint(4);
    return v5 >= v5;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f3(2788);
FuzzerInjectionPoint(7);
f3();
FuzzerInjectionPoint(8);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(9);
f3();
FuzzerInjectionPoint(10);