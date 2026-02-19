
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v2 = new ArrayBuffer(ArrayBuffer, ArrayBuffer);
FuzzerInjectionPoint(3);
    const v4 = new DataView(v2);
FuzzerInjectionPoint(4);
    function f5(a6, a7, a8) {
FuzzerInjectionPoint(5);
        const v10 = ({ value: v4 }).value;
FuzzerInjectionPoint(6);
        let v11;
FuzzerInjectionPoint(7);
        try { v11 = v10.getFloat64(); } catch (e) {}
FuzzerInjectionPoint(8);
        return v11;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    f5(f5, f5(), DataView);
FuzzerInjectionPoint(11);
    return f5;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);
f0();
FuzzerInjectionPoint(15);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(16);
f0();
FuzzerInjectionPoint(17);