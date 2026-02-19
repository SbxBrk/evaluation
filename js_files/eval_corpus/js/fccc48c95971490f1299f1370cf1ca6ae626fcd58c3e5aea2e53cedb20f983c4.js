
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    const v8 = Math.abs(887817.6743419173 >>> Int32Array);
FuzzerInjectionPoint(3);
    const v9 = { e: v8 };
FuzzerInjectionPoint(4);
    return 887817.6743419173;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v10 = f1();
FuzzerInjectionPoint(7);
f1(v10, f1, Int32Array);
FuzzerInjectionPoint(8);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(9);
f1(Int32Array, v10, f1);
FuzzerInjectionPoint(10);