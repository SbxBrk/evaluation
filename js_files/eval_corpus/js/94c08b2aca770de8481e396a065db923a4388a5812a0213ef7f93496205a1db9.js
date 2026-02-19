
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f1() {
FuzzerInjectionPoint(3);
        ("p").isWellFormed();
FuzzerInjectionPoint(4);
        return ("p")[0];
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    const v5 = f1();
FuzzerInjectionPoint(7);
    v5 == v5;
FuzzerInjectionPoint(8);
    const v7 = v5?.substr;
FuzzerInjectionPoint(9);
    class C8 extends f1 {

        n(a10) {
FuzzerInjectionPoint(11);
            return v5;
FuzzerInjectionPoint(12);
        }

    }
FuzzerInjectionPoint(14);
    return v7;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
const v11 = f0.prototype;
FuzzerInjectionPoint(17);
v11.constructor(f0);
FuzzerInjectionPoint(18);
v11.constructor();
FuzzerInjectionPoint(19);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(20);
f0();