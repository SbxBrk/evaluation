
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    const v5 = Array();
FuzzerInjectionPoint(3);
    v5.b = v5;
FuzzerInjectionPoint(4);
    function f6() {
FuzzerInjectionPoint(5);
        return f1;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    class C7 extends f6 {

        d = f6;

    }
FuzzerInjectionPoint(10);
    try {
FuzzerInjectionPoint(11);
    const t0 = "p";
FuzzerInjectionPoint(12);
    t0(Int8Array, v5);
FuzzerInjectionPoint(13);
    } catch (e) {}
FuzzerInjectionPoint(14);
    return f1;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
const v10 = f1();
FuzzerInjectionPoint(17);
const v11 = f1(v10, f1);
FuzzerInjectionPoint(18);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(19);
f1(v10, v11);