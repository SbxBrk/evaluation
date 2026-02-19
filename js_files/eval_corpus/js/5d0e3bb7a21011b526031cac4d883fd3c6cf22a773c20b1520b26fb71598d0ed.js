
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f1(a2) {
FuzzerInjectionPoint(3);
        class C4 {

            valueOf(a6, a7) {
FuzzerInjectionPoint(5);
                Object.defineProperty(WeakSet, "e", { value: a7 });
FuzzerInjectionPoint(6);
            }

        }
FuzzerInjectionPoint(8);
        const v8 = new C4();
FuzzerInjectionPoint(9);
        const v12 = new Uint16Array(140);
FuzzerInjectionPoint(10);
        for (const v13 in v12) {
FuzzerInjectionPoint(11);
            v8.valueOf(8n, v12);
FuzzerInjectionPoint(12);
        }
FuzzerInjectionPoint(13);
        return C4;
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    let v15;
FuzzerInjectionPoint(16);
    try { v15 = f1(f1); } catch (e) {}
FuzzerInjectionPoint(17);
    %OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(18);
    return v15;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
f0.apply(f0, f0, f0, f0, f0);
FuzzerInjectionPoint(21);
f0();
FuzzerInjectionPoint(22);
f0();