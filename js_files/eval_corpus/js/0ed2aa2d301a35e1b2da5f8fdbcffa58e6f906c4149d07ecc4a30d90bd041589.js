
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
    function f2() {
FuzzerInjectionPoint(6);
        return f1;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    Object.defineProperty(f1, "finally", { enumerable: true, get: f2 });
FuzzerInjectionPoint(9);
    class C3 extends f1 {

        static {
FuzzerInjectionPoint(11);
            try {
FuzzerInjectionPoint(12);
                super.finally();
FuzzerInjectionPoint(13);
            } catch(e6) {
FuzzerInjectionPoint(14);
            }
FuzzerInjectionPoint(15);
        }

    }
FuzzerInjectionPoint(17);
    return C3;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
const v7 = f0.prototype;
FuzzerInjectionPoint(20);
v7.constructor(v7, v7, f0, f0, v7);
FuzzerInjectionPoint(21);
f0();
FuzzerInjectionPoint(22);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(23);
f0();