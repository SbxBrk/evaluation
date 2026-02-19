
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const t0 = constructor(constructor).Intl.ListFormat;
FuzzerInjectionPoint(2);
const v4 = new t0();
FuzzerInjectionPoint(3);
function f5() {
FuzzerInjectionPoint(4);
    let v6 = -2.0;
FuzzerInjectionPoint(5);
    v6 <<= v4;
FuzzerInjectionPoint(6);
    return f5;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const t7 = f5();
FuzzerInjectionPoint(9);
t7();
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(11);
f5();
FuzzerInjectionPoint(12);