
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f1() {
FuzzerInjectionPoint(3);
        return ("p")[0];
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    const v4 = f1();
FuzzerInjectionPoint(6);
    v4 == v4;
FuzzerInjectionPoint(7);
    v4[Symbol.iterator];
FuzzerInjectionPoint(8);
    class C9 extends f1 {

        n(a11) {
FuzzerInjectionPoint(10);
            return v4;
FuzzerInjectionPoint(11);
        }

    }
FuzzerInjectionPoint(13);
    return f0;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
const v12 = f0.prototype;
FuzzerInjectionPoint(16);
v12.constructor();
FuzzerInjectionPoint(17);
v12.constructor();
FuzzerInjectionPoint(18);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(19);
f0();