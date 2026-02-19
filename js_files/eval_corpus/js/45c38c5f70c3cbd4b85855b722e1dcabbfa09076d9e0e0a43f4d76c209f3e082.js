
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
    return v8 * v6;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v11 = f1();
FuzzerInjectionPoint(10);
f1(v11, v11, f1);
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(12);
f1();
FuzzerInjectionPoint(13);