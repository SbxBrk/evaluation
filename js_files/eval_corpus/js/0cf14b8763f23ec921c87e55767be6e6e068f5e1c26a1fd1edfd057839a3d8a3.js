
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    function f4(a5, a6, a7) {
FuzzerInjectionPoint(3);
        class C8 {

            m(a10) {
FuzzerInjectionPoint(5);
                const v11 = %WasmStruct();
FuzzerInjectionPoint(6);
                return v11;
FuzzerInjectionPoint(7);
            }

        }
FuzzerInjectionPoint(9);
        const v12 = new C8();
FuzzerInjectionPoint(10);
        const v13 = v12.m();
FuzzerInjectionPoint(11);
        (-9 >>> -9) in v13;
FuzzerInjectionPoint(12);
        return a3;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    try { f4(); } catch (e) {}
FuzzerInjectionPoint(15);
    return f0;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f0(f0, f0(), f0);
FuzzerInjectionPoint(18);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(19);
f0();