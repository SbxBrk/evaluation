
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(2);
    async function f6(a7, a8, a9, a10) {
FuzzerInjectionPoint(3);
        a4 | 53;
FuzzerInjectionPoint(4);
        await a8;
FuzzerInjectionPoint(5);
        return Int8Array;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    f6();
FuzzerInjectionPoint(8);
    return a5;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v14 = f2();
FuzzerInjectionPoint(11);
f2(v14, v14, 53);
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(13);
f2();
FuzzerInjectionPoint(14);