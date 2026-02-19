
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    const v7 = Math.sign(a4 ^ Int32Array);
FuzzerInjectionPoint(3);
    const v8 = v7 - v7;
FuzzerInjectionPoint(4);
    for (let v9 = 0; v9 < 5; v9++) {
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    return a4 % (v8 / 268435439);
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v13 = f1(Int32Array, Int32Array, Int32Array);
FuzzerInjectionPoint(9);
const v14 = f1();
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(11);
f1(v14, v13, v13);
FuzzerInjectionPoint(12);