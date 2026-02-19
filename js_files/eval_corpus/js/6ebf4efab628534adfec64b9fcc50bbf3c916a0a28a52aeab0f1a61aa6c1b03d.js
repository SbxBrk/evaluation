
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    const v6 = new Float32Array();
FuzzerInjectionPoint(3);
    const v9 = new Uint16Array(v6[58]);
FuzzerInjectionPoint(4);
    const v13 = Math.sign(887817.6743419173 ^ Int32Array);
FuzzerInjectionPoint(5);
    const v14 = { e: v13 };
FuzzerInjectionPoint(6);
    return v9;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f1(Int32Array, Int32Array, f1);
FuzzerInjectionPoint(9);
const v16 = f1();
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(11);
f1(f1, v16, f1);
FuzzerInjectionPoint(12);