
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    function f4(a5) {
FuzzerInjectionPoint(3);
        const v8 = new WeakMap();
FuzzerInjectionPoint(4);
        class C9 {

            constructor(a11, a12) {
FuzzerInjectionPoint(6);
                v8.set(v8);
FuzzerInjectionPoint(7);
            }

        }
FuzzerInjectionPoint(9);
        new C9();
FuzzerInjectionPoint(10);
        gc({ execution: "async", type: "minor" });
FuzzerInjectionPoint(11);
        return WeakMap;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    const v19 = f4(f4);
FuzzerInjectionPoint(14);
    f4(f4(f0));
FuzzerInjectionPoint(15);
    return v19;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
const v22 = f0();
FuzzerInjectionPoint(18);
f0(v22, v22, v22);