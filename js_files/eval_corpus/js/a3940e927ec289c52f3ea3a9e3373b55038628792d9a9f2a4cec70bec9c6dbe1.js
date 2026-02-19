
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v3 = new ArrayBuffer(6);
FuzzerInjectionPoint(3);
    const v5 = new DataView(v3);
FuzzerInjectionPoint(4);
    function f6(a7, a8, a9) {
FuzzerInjectionPoint(5);
        ({ value: v5 }).value.getInt8();
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    f6(DataView, f0, f0);
FuzzerInjectionPoint(8);
    f6();
FuzzerInjectionPoint(9);
    return ArrayBuffer;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f0();
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(14);
f0();
FuzzerInjectionPoint(15);