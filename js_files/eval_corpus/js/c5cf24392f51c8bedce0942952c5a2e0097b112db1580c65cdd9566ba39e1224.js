
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    const v8 = Math.sign(887817.6743419173 ^ Int32Array);
FuzzerInjectionPoint(3);
    v8 - v8;
FuzzerInjectionPoint(4);
    return { e: v8 };
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f1(Int32Array, Int32Array, f1(f1, Int32Array, Int32Array));
FuzzerInjectionPoint(7);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(8);
f1();
FuzzerInjectionPoint(9);