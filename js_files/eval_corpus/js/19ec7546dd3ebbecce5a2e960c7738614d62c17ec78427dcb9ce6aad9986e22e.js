
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    try {
FuzzerInjectionPoint(3);
        f0();
FuzzerInjectionPoint(4);
    } catch(e2) {
FuzzerInjectionPoint(5);
        function f3() {
FuzzerInjectionPoint(6);
            return f0;
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
        class C4 extends f3 {

            static {
FuzzerInjectionPoint(10);
                try {
FuzzerInjectionPoint(11);
                    super.finally();
FuzzerInjectionPoint(12);
                } catch(e7) {
FuzzerInjectionPoint(13);
                }
FuzzerInjectionPoint(14);
            }

        }
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    return f0;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f0();