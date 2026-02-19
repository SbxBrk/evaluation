
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v3 = new ArrayBuffer();
FuzzerInjectionPoint(3);
    const v5 = new DataView(v3);
FuzzerInjectionPoint(4);
    try { v5.setFloat64(4294967296); } catch (e) {}
FuzzerInjectionPoint(5);
    try {
FuzzerInjectionPoint(6);
        v5.setFloat64(4294967296);
FuzzerInjectionPoint(7);
    } catch(e8) {
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    return f0;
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