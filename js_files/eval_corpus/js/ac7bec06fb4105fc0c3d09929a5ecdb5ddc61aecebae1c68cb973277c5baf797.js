
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    function f4(a5, a6) {
FuzzerInjectionPoint(3);
        for (let v8 = 0; v8 < 5; v8++) {
FuzzerInjectionPoint(4);
        }
FuzzerInjectionPoint(5);
        const v9 = new ArrayBuffer();
FuzzerInjectionPoint(6);
        const v11 = new DataView(v9);
FuzzerInjectionPoint(7);
        try { v11.setFloat16(); } catch (e) {}
FuzzerInjectionPoint(8);
        return a2;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    f4(f0, f4(f0, a3));
FuzzerInjectionPoint(11);
    return f0;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
const v15 = f0(f0, f0, f0);
FuzzerInjectionPoint(14);
const v16 = f0(v15, v15, v15);
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(16);
f0(v16, v15, v16);
FuzzerInjectionPoint(17);