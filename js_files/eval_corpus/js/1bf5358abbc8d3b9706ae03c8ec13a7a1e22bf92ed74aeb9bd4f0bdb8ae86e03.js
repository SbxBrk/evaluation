
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    class C5 {

    }
FuzzerInjectionPoint(4);
    Math.imul(1073741823, a2);
FuzzerInjectionPoint(5);
    const v8 = Math.log10(Math);
FuzzerInjectionPoint(6);
    function f9(a10, a11, a12) {
FuzzerInjectionPoint(7);
        a12 % a12;
FuzzerInjectionPoint(8);
        return a3;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    f9(f9, C5, v8);
FuzzerInjectionPoint(11);
    return a4;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
const v15 = f1(1073741823, 1073741823, f1);
FuzzerInjectionPoint(14);
f1();
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(16);
f1(f1, v15, v15);