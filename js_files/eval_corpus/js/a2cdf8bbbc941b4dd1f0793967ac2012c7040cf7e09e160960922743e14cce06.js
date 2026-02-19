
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
    const v5 = v4 == v4;
FuzzerInjectionPoint(7);
    try { new v4(f0, v5, v4, v5); } catch (e) {}
FuzzerInjectionPoint(8);
    class C7 extends f1 {

        n(a9) {
FuzzerInjectionPoint(10);
            return v4;
FuzzerInjectionPoint(11);
        }

    }
FuzzerInjectionPoint(13);
    return f1;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
const v10 = f0.prototype;
FuzzerInjectionPoint(16);
v10.constructor();
FuzzerInjectionPoint(17);
v10.constructor(v10);
FuzzerInjectionPoint(18);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(19);
f0();