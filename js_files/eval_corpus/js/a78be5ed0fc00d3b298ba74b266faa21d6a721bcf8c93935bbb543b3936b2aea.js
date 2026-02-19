
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-4,-9223372036854775807,65535,-46060,512];
FuzzerInjectionPoint(2);
function f4(a5, a6, a7) {
FuzzerInjectionPoint(3);
    a7.e = a7;
FuzzerInjectionPoint(4);
    for (const v8 in a7) {
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    const v11 = Math.exp(0.006747058553866703);
FuzzerInjectionPoint(7);
    function f12() {
FuzzerInjectionPoint(8);
        return v11;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    return a7;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v13 = f4(BigUint64Array, v1, f4);
FuzzerInjectionPoint(13);
v13.toString = Symbol;
FuzzerInjectionPoint(14);
f4(BigUint64Array, Int32Array, "23967842");
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(16);
f4("23967842", v13, f4);
FuzzerInjectionPoint(17);