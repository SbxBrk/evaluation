
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    function f4() {
FuzzerInjectionPoint(3);
        const v6 = new ArrayBuffer();
FuzzerInjectionPoint(4);
        const v8 = new DataView(v6);
FuzzerInjectionPoint(5);
        const v9 = v8.getInt16;
FuzzerInjectionPoint(6);
        let v10;
FuzzerInjectionPoint(7);
        try { v10 = v9(f4, a2); } catch (e) {}
FuzzerInjectionPoint(8);
        return v10;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    f4();
FuzzerInjectionPoint(11);
    %OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(12);
    return f0;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const v12 = f0();
FuzzerInjectionPoint(15);
const v13 = f0(v12, f0, v12);
FuzzerInjectionPoint(16);
f0(v13, v13, f0);
FuzzerInjectionPoint(17);