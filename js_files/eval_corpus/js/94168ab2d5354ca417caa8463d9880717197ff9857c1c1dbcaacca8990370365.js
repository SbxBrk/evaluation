
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    const v8 = Math.max(1000000000.0, Math.atan(-2.2250738585072014e-308));
FuzzerInjectionPoint(3);
    function f9(a10, a11, a12) {
FuzzerInjectionPoint(4);
        a10(v8);
FuzzerInjectionPoint(5);
        return 1000000000.0;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    class C14 {

    }
FuzzerInjectionPoint(9);
    return f1;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v15 = f1();
FuzzerInjectionPoint(12);
f1(v15, v15, 1000000000.0);
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(14);
f1();