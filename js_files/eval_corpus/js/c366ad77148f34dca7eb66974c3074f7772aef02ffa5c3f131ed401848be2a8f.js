
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    let v7 = 887817.6743419173 ^ Int32Array;
FuzzerInjectionPoint(3);
    v7++;
FuzzerInjectionPoint(4);
    const v9 = Math.sign(v7);
FuzzerInjectionPoint(5);
    const v10 = { e: v9 };
FuzzerInjectionPoint(6);
    return v7;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v11 = f1(Int32Array, Int32Array, f1);
FuzzerInjectionPoint(9);
const v12 = f1();
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(11);
f1(v11, v12, f1);
FuzzerInjectionPoint(12);