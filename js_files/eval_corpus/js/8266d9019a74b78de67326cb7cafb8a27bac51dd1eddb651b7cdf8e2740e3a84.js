
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    function f5() {
FuzzerInjectionPoint(3);
        return f1;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    async function f6(a7, a8, a9) {
FuzzerInjectionPoint(6);
        a9.constructor;
FuzzerInjectionPoint(7);
        return a9;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    f6(a4, 36757, f6);
FuzzerInjectionPoint(10);
    function f12(a13) {
FuzzerInjectionPoint(11);
        return f6;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    f6.then = f12;
FuzzerInjectionPoint(14);
    return f6(f5, f5, f6);
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f1();
FuzzerInjectionPoint(17);
f1(36757, f1, 36757);
FuzzerInjectionPoint(18);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(19);
f1();
FuzzerInjectionPoint(20);