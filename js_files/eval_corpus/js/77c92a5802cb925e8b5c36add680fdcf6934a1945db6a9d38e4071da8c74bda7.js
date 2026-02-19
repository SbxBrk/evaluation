
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    class C5 {

    }
FuzzerInjectionPoint(4);
    const v7 = Math.log10(Math);
FuzzerInjectionPoint(5);
    function f8(a9, a10, a11) {
FuzzerInjectionPoint(6);
        return a11 >> gc;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    f8(f8, C5, v7);
FuzzerInjectionPoint(9);
    return f8();
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f1(f1, gc, gc);
FuzzerInjectionPoint(12);
const v16 = f1();
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(14);
f1(v16, gc, v16);