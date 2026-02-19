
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
            const v12 = v11 * v6;
FuzzerInjectionPoint(6);
            new WeakMap();
FuzzerInjectionPoint(7);
            v12 % a10;
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
        return v6;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    return f7(f2, a3, 1024);
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f2();
FuzzerInjectionPoint(14);
const v18 = f2(1024, 1024, f2);
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(16);
f2(v18, Uint32Array, v18);
FuzzerInjectionPoint(17);