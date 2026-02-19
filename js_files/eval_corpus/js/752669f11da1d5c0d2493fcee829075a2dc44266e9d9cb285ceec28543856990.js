
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-4,-9223372036854775807,65535,-46060,512];
FuzzerInjectionPoint(2);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(3);
    for (const v7 in a6) {
FuzzerInjectionPoint(4);
        v0[a6];
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    const v12 = {

        [a4](a10, a11) {
FuzzerInjectionPoint(8);
        },

    };
FuzzerInjectionPoint(10);
    return BigUint64Array;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v13 = f3(BigUint64Array, v0, f3);
FuzzerInjectionPoint(13);
f3(BigUint64Array, Int32Array, "23967842");
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(15);
f3("23967842", v13, f3);