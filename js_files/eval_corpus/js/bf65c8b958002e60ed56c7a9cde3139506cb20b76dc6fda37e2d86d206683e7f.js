
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    const v6 = a4 ^ Int32Array;
FuzzerInjectionPoint(3);
    const v7 = Math.sign(v6);
FuzzerInjectionPoint(4);
    return (v7 - v7) * v6;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f1(f1, f1, Int32Array);
FuzzerInjectionPoint(7);
f1();
FuzzerInjectionPoint(8);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(9);
f1();
FuzzerInjectionPoint(10);