
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    function f4(a5) {
FuzzerInjectionPoint(3);
        const v8 = new WeakMap(a1);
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
        gc({ h: f4, execution: "async", type: "minor" });
FuzzerInjectionPoint(11);
        return f0;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    f4(f0);
FuzzerInjectionPoint(14);
    f4(a3);
FuzzerInjectionPoint(15);
    return f4(f0);
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f0();
FuzzerInjectionPoint(18);
f0();