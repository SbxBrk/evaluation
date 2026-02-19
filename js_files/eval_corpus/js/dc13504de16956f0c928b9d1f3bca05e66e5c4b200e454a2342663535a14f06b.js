
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    function f3(a4, a5) {
FuzzerInjectionPoint(3);
        const v7 = new ArrayBuffer(a4, a4);
FuzzerInjectionPoint(4);
        const v9 = new DataView(v7);
FuzzerInjectionPoint(5);
        try { v9.setFloat16(); } catch (e) {}
FuzzerInjectionPoint(6);
        return f0;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    f3(f3, a1);
FuzzerInjectionPoint(9);
    f3(f0, a1);
FuzzerInjectionPoint(10);
    return f0;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v13 = f0(f0, f0);
FuzzerInjectionPoint(13);
f0(v13, v13);
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(15);
f0();
FuzzerInjectionPoint(16);