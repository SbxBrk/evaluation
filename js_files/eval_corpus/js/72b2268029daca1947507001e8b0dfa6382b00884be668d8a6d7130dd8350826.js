
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f1() {
FuzzerInjectionPoint(3);
        return f1;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    class C2 extends f1 {

        static {
FuzzerInjectionPoint(7);
            try {
FuzzerInjectionPoint(8);
                super.finally();
FuzzerInjectionPoint(9);
            } catch(e5) {
FuzzerInjectionPoint(10);
            }
FuzzerInjectionPoint(11);
        }

    }
FuzzerInjectionPoint(13);
    return f0;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f0.prototype.constructor();
FuzzerInjectionPoint(16);
f0();
FuzzerInjectionPoint(17);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(18);
f0();