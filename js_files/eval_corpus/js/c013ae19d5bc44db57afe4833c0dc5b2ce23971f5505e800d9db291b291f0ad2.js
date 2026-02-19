
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(2);
    a5--;
FuzzerInjectionPoint(3);
    const v7 = { d: a5 };
FuzzerInjectionPoint(4);
    return 9;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v8 = f2(1000, 1000, 9);
FuzzerInjectionPoint(7);
const v9 = f2();
FuzzerInjectionPoint(8);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(9);
f2(v8, f2, v9);
FuzzerInjectionPoint(10);