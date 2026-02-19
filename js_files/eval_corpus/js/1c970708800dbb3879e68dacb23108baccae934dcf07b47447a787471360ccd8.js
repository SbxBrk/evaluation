
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    let v3 = -65537;
FuzzerInjectionPoint(3);
    while (v3 < -2) {
FuzzerInjectionPoint(4);
        v3++;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    function f6(a7, a8) {
FuzzerInjectionPoint(7);
        eval();
FuzzerInjectionPoint(8);
        return a7;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f1(f1(f1));
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(13);
f1();
FuzzerInjectionPoint(14);