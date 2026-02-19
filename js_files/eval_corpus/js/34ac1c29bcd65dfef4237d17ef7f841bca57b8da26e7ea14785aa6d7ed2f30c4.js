
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f1() {
FuzzerInjectionPoint(5);
    const v3 = new Map();
FuzzerInjectionPoint(6);
    v3.set(v3, v3);
FuzzerInjectionPoint(7);
    f0(f0, ...v3, ...v3);
FuzzerInjectionPoint(8);
    %OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(9);
    return f1;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f1();
FuzzerInjectionPoint(12);
const t10 = f1();
FuzzerInjectionPoint(13);
t10();
FuzzerInjectionPoint(14);