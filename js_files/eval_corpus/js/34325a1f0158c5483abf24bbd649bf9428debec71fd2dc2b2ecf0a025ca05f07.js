
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    function f2() {
FuzzerInjectionPoint(3);
        function f3() {
FuzzerInjectionPoint(4);
            return f0;
FuzzerInjectionPoint(5);
        }
FuzzerInjectionPoint(6);
        class C4 extends f3 {

            static {
FuzzerInjectionPoint(8);
                super.b;
FuzzerInjectionPoint(9);
            }

        }
FuzzerInjectionPoint(11);
        return f0;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    f2.prototype.constructor();
FuzzerInjectionPoint(14);
    f2();
FuzzerInjectionPoint(15);
    %OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(16);
    return f2();
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
f0(f0);
FuzzerInjectionPoint(19);
f0();