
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
    f1();
FuzzerInjectionPoint(7);
    class C6 extends f1 {

        n(a8) {
FuzzerInjectionPoint(9);
            return v4;
FuzzerInjectionPoint(10);
        }

    }
FuzzerInjectionPoint(12);
    return v4;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f0.prototype.constructor();
FuzzerInjectionPoint(15);
f0();
FuzzerInjectionPoint(16);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(17);
f0();