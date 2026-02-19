
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(2);
    const v8 = -6 - (a5 >> a5);
FuzzerInjectionPoint(3);
    const v9 = { h: v8 };
FuzzerInjectionPoint(4);
    return 2147483648;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f3();
FuzzerInjectionPoint(7);
const v11 = f3(10, 2147483648);
FuzzerInjectionPoint(8);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(9);
f3(v11, 2147483648, v11);
FuzzerInjectionPoint(10);