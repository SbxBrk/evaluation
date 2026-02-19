
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    function f2(a3, a4, a5, a6) {
FuzzerInjectionPoint(3);
        a6 === true;
FuzzerInjectionPoint(4);
        return true;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    f2();
FuzzerInjectionPoint(7);
    return f2;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f1();
FuzzerInjectionPoint(10);
%OptimizeMaglevOnNextCall(f1());
FuzzerInjectionPoint(11);
f1();
FuzzerInjectionPoint(12);