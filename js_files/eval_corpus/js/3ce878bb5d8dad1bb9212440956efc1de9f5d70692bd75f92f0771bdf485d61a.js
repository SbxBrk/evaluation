
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(2);
    const v8 = (1.6578715302945435e+308 << a4) >> 2147483649;
FuzzerInjectionPoint(3);
    const v9 = { [-65537]: v8 };
FuzzerInjectionPoint(4);
    return -65537;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f3(-65537, f3, f3(-65537, f3, -65537));
FuzzerInjectionPoint(7);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(8);
f3();
FuzzerInjectionPoint(9);