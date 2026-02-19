
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v5 = new Int8Array(a3);
FuzzerInjectionPoint(3);
    const t2 = v5.constructor;
FuzzerInjectionPoint(4);
    const v7 = new t2(f0, f0);
FuzzerInjectionPoint(5);
    function f9(a10, a11, a12) {
FuzzerInjectionPoint(6);
        v7[536870889] %= 1;
FuzzerInjectionPoint(7);
        return Int8Array;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    f9(f0, Int8Array, a2);
FuzzerInjectionPoint(10);
    %OptimizeFunctionOnNextCall(f9);
FuzzerInjectionPoint(11);
    return v5;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f0(f0, f0, f0);
FuzzerInjectionPoint(14);
const v15 = f0();
FuzzerInjectionPoint(15);
f0(v15, v15, f0);
FuzzerInjectionPoint(16);