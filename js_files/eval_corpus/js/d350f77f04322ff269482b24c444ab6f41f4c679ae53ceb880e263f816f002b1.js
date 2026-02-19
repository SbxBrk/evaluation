
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f1(a2, a3) {
FuzzerInjectionPoint(3);
        const v5 = new ArrayBuffer();
FuzzerInjectionPoint(4);
        const v7 = new DataView(v5);
FuzzerInjectionPoint(5);
        try { v7.getInt32(); } catch (e) {}
FuzzerInjectionPoint(6);
        return ArrayBuffer;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    %OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(9);
    f1(f0, f0);
FuzzerInjectionPoint(10);
    return f0;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(15);
f0();
FuzzerInjectionPoint(16);