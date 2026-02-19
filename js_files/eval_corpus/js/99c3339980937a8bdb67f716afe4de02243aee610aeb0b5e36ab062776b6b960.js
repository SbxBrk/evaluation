
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(2);
    const v6 = { [2]: 268435456 };
FuzzerInjectionPoint(3);
    v6[2] = v6;
FuzzerInjectionPoint(4);
    const v8 = !v6.isPrototypeOf();
FuzzerInjectionPoint(5);
    v8 && v8;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f2();
FuzzerInjectionPoint(8);
f2();
FuzzerInjectionPoint(9);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(10);
f2();
FuzzerInjectionPoint(11);