
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    function f4() {
FuzzerInjectionPoint(3);
        return f0;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    async function f5(a6, a7, a8) {
FuzzerInjectionPoint(6);
        const t5 = a8.constructor;
FuzzerInjectionPoint(7);
        const v10 = t5();
FuzzerInjectionPoint(8);
        v10.b = v10;
FuzzerInjectionPoint(9);
        return a8;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    f5(f4, f4, f5);
FuzzerInjectionPoint(12);
    return f5;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const v12 = f0(f0, f0, f0);
FuzzerInjectionPoint(15);
const v13 = f0(v12, v12, f0);
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(17);
f0(v12, v13, f0);
FuzzerInjectionPoint(18);