
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v4 = [-4,-9223372036854775807,65535,-46060,512];
FuzzerInjectionPoint(3);
    function f7(a8, a9, a10) {
FuzzerInjectionPoint(4);
        v4[a10];
FuzzerInjectionPoint(5);
        return a10;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    f7();
FuzzerInjectionPoint(8);
    f7(BigUint64Array, Int32Array, "23967842");
FuzzerInjectionPoint(9);
    return a3;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v15 = f0(f0, f0, f0);
FuzzerInjectionPoint(12);
f0(v15, f0, v15);
FuzzerInjectionPoint(13);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(14);
f0(f0, f0, v15);
FuzzerInjectionPoint(15);