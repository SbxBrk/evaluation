
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    try {
FuzzerInjectionPoint(3);
        f1();
FuzzerInjectionPoint(4);
    } catch(e3) {
FuzzerInjectionPoint(5);
        function f4() {
FuzzerInjectionPoint(6);
            return f1;
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
        class C5 extends f4 {

            static [2802] = f4;

            static {
FuzzerInjectionPoint(11);
                try {
FuzzerInjectionPoint(12);
                    super.finally();
FuzzerInjectionPoint(13);
                } catch(e8) {
FuzzerInjectionPoint(14);
                }
FuzzerInjectionPoint(15);
            }

        }
FuzzerInjectionPoint(17);
    }
FuzzerInjectionPoint(18);
    return f1;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
f1();