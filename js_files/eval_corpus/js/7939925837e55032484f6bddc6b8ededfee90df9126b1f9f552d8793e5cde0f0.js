
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Uint32Array();
FuzzerInjectionPoint(2);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(3);
    const v9 = 887817.6743419173 ^ Int32Array;
FuzzerInjectionPoint(4);
    for (let v10 = 0; v10 < 5; v10++) {
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    const v11 = Math.sign(v9);
FuzzerInjectionPoint(7);
    v1[v11 - v11] = a4;
FuzzerInjectionPoint(8);
    return Int32Array;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f3(v1, f3, Int32Array);
FuzzerInjectionPoint(11);
f3(f3, f3, v1);
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(13);
f3();
FuzzerInjectionPoint(14);