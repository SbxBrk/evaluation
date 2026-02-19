
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f1() {
FuzzerInjectionPoint(3);
        return ("p")[0].codePointAt();
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    const v5 = f1();
FuzzerInjectionPoint(6);
    f1();
FuzzerInjectionPoint(7);
    class C7 extends f1 {

        n(a9) {
FuzzerInjectionPoint(9);
            return v5;
FuzzerInjectionPoint(10);
        }

    }
FuzzerInjectionPoint(12);
    return f0;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const v10 = f0.prototype;
FuzzerInjectionPoint(15);
const v11 = v10.constructor();
FuzzerInjectionPoint(16);
const v12 = v10.constructor(v11);
FuzzerInjectionPoint(17);
try { v12.replaceAll(v11, f0, v10); } catch (e) {}
FuzzerInjectionPoint(18);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(19);
f0();