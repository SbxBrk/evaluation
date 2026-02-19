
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
    const v11 = ~Math.log10(v8);
FuzzerInjectionPoint(7);
    return v11 * v11;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v13 = f1();
FuzzerInjectionPoint(10);
const v14 = f1();
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(12);
f1(v13, v14, f1);
FuzzerInjectionPoint(13);