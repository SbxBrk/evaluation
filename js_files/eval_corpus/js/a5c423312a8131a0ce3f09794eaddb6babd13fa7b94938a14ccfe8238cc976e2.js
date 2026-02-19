
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(2);
    const v7 = a5 >> a5;
FuzzerInjectionPoint(3);
    class C8 {

    }
FuzzerInjectionPoint(5);
    this.console;
FuzzerInjectionPoint(6);
    const v11 = -6 - v7;
FuzzerInjectionPoint(7);
    const v12 = { h: v11 };
FuzzerInjectionPoint(8);
    return v11;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f3(f3, 10, -6);
FuzzerInjectionPoint(11);
f3(10, 2147483648);
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(13);
f3();