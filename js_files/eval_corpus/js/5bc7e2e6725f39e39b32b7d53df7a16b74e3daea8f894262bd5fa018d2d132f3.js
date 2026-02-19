
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    function f4(a5, a6, a7) {
FuzzerInjectionPoint(3);
        const v9 = new Uint32Array(a6, a2, a2);
FuzzerInjectionPoint(4);
        const v11 = new Int8Array(a1, a3, a1);
FuzzerInjectionPoint(5);
        const v13 = [];
FuzzerInjectionPoint(6);
        Reflect.apply(v9.sort, v11, v13);
FuzzerInjectionPoint(7);
        return a3;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    f4();
FuzzerInjectionPoint(10);
    %OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(11);
    return f0;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
const v17 = f0(f0, f0, f0);
FuzzerInjectionPoint(14);
f0(f0, v17, v17);
FuzzerInjectionPoint(15);
f0(v17, v17, v17);
FuzzerInjectionPoint(16);