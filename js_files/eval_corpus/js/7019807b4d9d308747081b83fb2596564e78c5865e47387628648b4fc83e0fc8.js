
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    ("FQ").length;
FuzzerInjectionPoint(3);
    const v8 = Math.atan(-2.2250738585072014e-308);
FuzzerInjectionPoint(4);
    class C9 {

    }
FuzzerInjectionPoint(6);
    ~v8;
FuzzerInjectionPoint(7);
    return a4;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v11 = f1(f1, "FQ", f1);
FuzzerInjectionPoint(10);
f1(v11, v11, "FQ");
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(12);
f1();