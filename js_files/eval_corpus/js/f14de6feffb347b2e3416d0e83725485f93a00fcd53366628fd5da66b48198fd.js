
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

            static 2963784307 = f0;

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
    }
FuzzerInjectionPoint(18);
    return f0;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
f0();