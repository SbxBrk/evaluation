
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f13(a14, a15) {
FuzzerInjectionPoint(2);
    class C16 {

    }
FuzzerInjectionPoint(4);
    try {
FuzzerInjectionPoint(5);
        C16.trunc(null);
FuzzerInjectionPoint(6);
    } catch(e19) {
FuzzerInjectionPoint(7);
        function f22(a23, a24) {
FuzzerInjectionPoint(8);
            const v26 = new ArrayBuffer(a24);
FuzzerInjectionPoint(9);
            const v28 = new DataView(v26);
FuzzerInjectionPoint(10);
            try { v28.setFloat16(a15, a15); } catch (e) {}
FuzzerInjectionPoint(11);
            return a15;
FuzzerInjectionPoint(12);
        }
FuzzerInjectionPoint(13);
        const v30 = f22();
FuzzerInjectionPoint(14);
        f22(C16, f22);
FuzzerInjectionPoint(15);
        %OptimizeFunctionOnNextCall(f22);
FuzzerInjectionPoint(16);
        f22(v30, null);
FuzzerInjectionPoint(17);
    }
FuzzerInjectionPoint(18);
    return 29484n;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
f13();