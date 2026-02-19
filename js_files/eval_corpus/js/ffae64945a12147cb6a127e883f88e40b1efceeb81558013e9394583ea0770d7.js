
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
    %OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(3);
    const v4 = [];
FuzzerInjectionPoint(4);
    Reflect.apply(Math.min, 1846, v4);
FuzzerInjectionPoint(5);
    return f2;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v7 = f2();
FuzzerInjectionPoint(8);
f2();
FuzzerInjectionPoint(9);
v7();
FuzzerInjectionPoint(10);