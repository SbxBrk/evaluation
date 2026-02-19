
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    function f4(a5, a6, a7) {
FuzzerInjectionPoint(3);
        class C9 extends Date {

            constructor(a11, a12, a13) {
FuzzerInjectionPoint(5);
                super();
FuzzerInjectionPoint(6);
                const v15 = new ArrayBuffer(a5);
FuzzerInjectionPoint(7);
                v15.slice();
FuzzerInjectionPoint(8);
            }

        }
FuzzerInjectionPoint(10);
        const v17 = new C9();
FuzzerInjectionPoint(11);
        return v17;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    let v18;
FuzzerInjectionPoint(14);
    try { v18 = f4(a1, a2, a3); } catch (e) {}
FuzzerInjectionPoint(15);
    return v18;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f0(f0, f0, f0);
FuzzerInjectionPoint(18);
f0();
FuzzerInjectionPoint(19);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(20);
f0(f0, f0, f0);