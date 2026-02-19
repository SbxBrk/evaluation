
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    const v6 = a4 ^ Int32Array;
FuzzerInjectionPoint(3);
    const v7 = Math.sign(v6);
FuzzerInjectionPoint(4);
    const v8 = v7 - v7;
FuzzerInjectionPoint(5);
    for (let v9 = 0; v9 < 5; v9++) {
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    const v10 = Math.exp(v8);
FuzzerInjectionPoint(8);
    v10 - v10;
FuzzerInjectionPoint(9);
    return v6;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v12 = f1();
FuzzerInjectionPoint(12);
f1(v12, v12, Int32Array);
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(14);
f1(v12, Int32Array, v12);
FuzzerInjectionPoint(15);