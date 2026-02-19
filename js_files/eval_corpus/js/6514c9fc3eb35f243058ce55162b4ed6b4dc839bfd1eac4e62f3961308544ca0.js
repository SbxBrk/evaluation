
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    function f3(a4, a5) {
FuzzerInjectionPoint(3);
        const v7 = new ArrayBuffer();
FuzzerInjectionPoint(4);
        const v9 = new DataView(v7);
FuzzerInjectionPoint(5);
        try { v9.setInt32(); } catch (e) {}
FuzzerInjectionPoint(6);
        return v9;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    f3(a1, a2);
FuzzerInjectionPoint(9);
    f3();
FuzzerInjectionPoint(10);
    return Math.pow();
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