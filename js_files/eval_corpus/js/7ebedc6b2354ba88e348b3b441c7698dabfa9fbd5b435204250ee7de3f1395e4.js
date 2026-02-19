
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
            this.b = this;
FuzzerInjectionPoint(8);
            try {
FuzzerInjectionPoint(9);
                super.finally();
FuzzerInjectionPoint(10);
            } catch(e5) {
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
const v6 = f0();
FuzzerInjectionPoint(17);
const v7 = f0.prototype;
FuzzerInjectionPoint(18);
v7.constructor();
FuzzerInjectionPoint(19);
const t17 = v7.constructor(v6);
FuzzerInjectionPoint(20);
t17();
FuzzerInjectionPoint(21);
f0();
FuzzerInjectionPoint(22);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(23);
f0();