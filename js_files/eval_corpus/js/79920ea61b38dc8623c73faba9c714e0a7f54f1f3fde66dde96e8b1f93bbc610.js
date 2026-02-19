
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(2);
    const v6 = 1024 >>> Uint32Array;
FuzzerInjectionPoint(3);
    function f7(a8, a9, a10) {
FuzzerInjectionPoint(4);
        for (let v11 = 0; v11 < 5; v11++) {
FuzzerInjectionPoint(5);
            v11 * v6;
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
        return f7;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    return f7();
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f2(f2(), Uint32Array, f2);
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(13);
f2();
FuzzerInjectionPoint(14);