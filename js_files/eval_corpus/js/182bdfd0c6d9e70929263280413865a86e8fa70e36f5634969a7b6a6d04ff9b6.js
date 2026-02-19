
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(2);
    const v6 = a4 >> a4;
FuzzerInjectionPoint(3);
    const v7 = v6 - v6;
FuzzerInjectionPoint(4);
    const v8 = { h: v7 };
FuzzerInjectionPoint(5);
    return 10;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f2();
FuzzerInjectionPoint(8);
f2(10, 2147483648);
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(10);
f2(2147483648, f2, 10);
FuzzerInjectionPoint(11);