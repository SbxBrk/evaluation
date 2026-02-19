
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    async function f4(a5, a6, a7, a8) {
FuzzerInjectionPoint(3);
        const v9 = %WasmArray();
FuzzerInjectionPoint(4);
        d = v9;
FuzzerInjectionPoint(5);
        await d;
FuzzerInjectionPoint(6);
        return a5;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    f4(a1, a3, a3, a1);
FuzzerInjectionPoint(9);
    return f0;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v13 = f0(f0, f0, f0);
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(14);
f0(v13, v13, v13);
FuzzerInjectionPoint(15);