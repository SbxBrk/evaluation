
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    function f5(a6) {
FuzzerInjectionPoint(3);
        const v9 = new Int8Array(1354);
FuzzerInjectionPoint(4);
        v9[v9[921]] %= 256;
FuzzerInjectionPoint(5);
        return 256;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    f5();
FuzzerInjectionPoint(8);
    f5(a3);
FuzzerInjectionPoint(9);
    return a1;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v13 = f0();
FuzzerInjectionPoint(12);
const v14 = f0();
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(14);
f0(v13, v14, v13);
FuzzerInjectionPoint(15);