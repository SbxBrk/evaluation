
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    return a2;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f4(a5, a6, a7) {
FuzzerInjectionPoint(5);
    const v8 = a5 >>> f4;
FuzzerInjectionPoint(6);
    f0 % Math.max(v8, v8);
FuzzerInjectionPoint(7);
    return a5;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v12 = f4(f0, f0, f4);
FuzzerInjectionPoint(10);
f4();
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(12);
f4(f4, f4, v12);
FuzzerInjectionPoint(13);