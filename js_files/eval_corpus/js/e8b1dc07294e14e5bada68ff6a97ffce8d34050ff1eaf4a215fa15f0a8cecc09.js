
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    function f5(a6, a7) {
FuzzerInjectionPoint(3);
        Math.asin(Math);
FuzzerInjectionPoint(4);
        return 3916;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    f5();
FuzzerInjectionPoint(7);
    const v11 = (3916)[185];
FuzzerInjectionPoint(8);
    function f12(a13, a14, a15) {
FuzzerInjectionPoint(9);
        return a13;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    const v16 = a4 ?? v11;
FuzzerInjectionPoint(12);
    v16 ?? v16;
FuzzerInjectionPoint(13);
    return a3;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
const v18 = f1();
FuzzerInjectionPoint(16);
const v19 = f1(v18, f1, v18);
FuzzerInjectionPoint(17);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(18);
f1(v19, v18, f1);
FuzzerInjectionPoint(19);