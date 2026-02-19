
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = constructor(constructor);
FuzzerInjectionPoint(2);
const v2 = v1.Intl;
FuzzerInjectionPoint(3);
const v3 = v2.NumberFormat(v2, v1, constructor);
FuzzerInjectionPoint(4);
function f4(a5, a6) {
FuzzerInjectionPoint(5);
    return ("minor").indexOf(v3);
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f4(f4(v1, v2), f4);
FuzzerInjectionPoint(8);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(9);
f4();
FuzzerInjectionPoint(10);