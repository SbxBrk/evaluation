
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    function f2() {
FuzzerInjectionPoint(3);
        function f3() {
FuzzerInjectionPoint(4);
            return a1;
FuzzerInjectionPoint(5);
        }
FuzzerInjectionPoint(6);
        class C4 extends f3 {

            static {
FuzzerInjectionPoint(8);
                try {
FuzzerInjectionPoint(9);
                    super.finally();
FuzzerInjectionPoint(10);
                } catch(e7) {
FuzzerInjectionPoint(11);
                }
FuzzerInjectionPoint(12);
            }

        }
FuzzerInjectionPoint(14);
        return f0;
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    f2.prototype.constructor();
FuzzerInjectionPoint(17);
    const v10 = f2();
FuzzerInjectionPoint(18);
    %OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(19);
    f2();
FuzzerInjectionPoint(20);
    return v10;
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
f0();
FuzzerInjectionPoint(23);
f0();