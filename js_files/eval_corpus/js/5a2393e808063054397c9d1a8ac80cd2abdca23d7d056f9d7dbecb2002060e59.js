
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new ArrayBuffer();
FuzzerInjectionPoint(2);
function f2(a3) {
FuzzerInjectionPoint(3);
    function f4() {
FuzzerInjectionPoint(4);
        function f5() {
FuzzerInjectionPoint(5);
            return f4;
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
        class C6 extends f5 {

            static {
FuzzerInjectionPoint(9);
                try {
FuzzerInjectionPoint(10);
                    super.finally(v1);
FuzzerInjectionPoint(11);
                } catch(e9) {
FuzzerInjectionPoint(12);
                }
FuzzerInjectionPoint(13);
            }

        }
FuzzerInjectionPoint(15);
        return a3;
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    f4.prototype.constructor();
FuzzerInjectionPoint(18);
    f4();
FuzzerInjectionPoint(19);
    %OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(20);
    return f4();
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
f2(f2());