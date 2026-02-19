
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
        try { v7.setInt32(v7, f1, v7); } catch (e) {}
FuzzerInjectionPoint(6);
        return f1;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    return f1();
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f0();
FuzzerInjectionPoint(11);
f0();
FuzzerInjectionPoint(12);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);