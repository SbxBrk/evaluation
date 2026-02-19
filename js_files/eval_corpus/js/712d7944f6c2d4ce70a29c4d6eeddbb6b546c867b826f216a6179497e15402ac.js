
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-4,-9223372036854775807,65535,-46060,512];
FuzzerInjectionPoint(2);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(3);
    a6.e = a6;
FuzzerInjectionPoint(4);
    for (const v7 in a6) {
FuzzerInjectionPoint(5);
        const v8 = v0[a6];
FuzzerInjectionPoint(6);
        v8 ?? v8;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    return a6;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v10 = f3(BigUint64Array, v0, f3);
FuzzerInjectionPoint(11);
f3(BigUint64Array, Int32Array, "23967842");
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(13);
f3("23967842", v10, f3);
FuzzerInjectionPoint(14);