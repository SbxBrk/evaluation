
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    const v8 = Math.sign(887817.6743419173 ^ Int32Array);
FuzzerInjectionPoint(3);
    const t1 = [-4096,6,977938630,35991,536870887];
FuzzerInjectionPoint(4);
    t1[7] = -9007199254740992;
FuzzerInjectionPoint(5);
    const v11 = { e: v8 };
FuzzerInjectionPoint(6);
    return 887817.6743419173;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v13 = f1(f1, f1(Int32Array, Int32Array, Int32Array), f1);
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(10);
f1(Int32Array, Int32Array, v13);
FuzzerInjectionPoint(11);