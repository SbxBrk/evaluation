
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let v0 = 0; v0 < 5; v0++) {
FuzzerInjectionPoint(2);
    class C1 {

    }
FuzzerInjectionPoint(4);
    function f2() {
FuzzerInjectionPoint(5);
        function f3() {
FuzzerInjectionPoint(6);
            return f2;
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
        Object.defineProperty(f3, "finally", { enumerable: true, get: C1 });
FuzzerInjectionPoint(9);
        class C4 extends f3 {

            static {
FuzzerInjectionPoint(11);
                try {
FuzzerInjectionPoint(12);
                    super.finally();
FuzzerInjectionPoint(13);
                } catch(e7) {
FuzzerInjectionPoint(14);
                }
FuzzerInjectionPoint(15);
            }

        }
FuzzerInjectionPoint(17);
        return C4;
FuzzerInjectionPoint(18);
    }
FuzzerInjectionPoint(19);
    %OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(20);
    f2();
FuzzerInjectionPoint(21);
}