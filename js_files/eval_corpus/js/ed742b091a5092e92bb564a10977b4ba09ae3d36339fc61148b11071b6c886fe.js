
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    async function f4(a5, a6, a7, a8) {
FuzzerInjectionPoint(3);
        return a8;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    return f4().catch();
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v11 = f0(f0, f0, f0);
FuzzerInjectionPoint(8);
const v12 = f0();
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(10);
f0(v11, f0, v12);
FuzzerInjectionPoint(11);