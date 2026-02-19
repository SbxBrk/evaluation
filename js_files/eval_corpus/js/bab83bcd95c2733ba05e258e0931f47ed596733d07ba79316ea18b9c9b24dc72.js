
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f1(a2) {
FuzzerInjectionPoint(3);
        a2 !== a2;
FuzzerInjectionPoint(4);
        Math.log10(undefined);
FuzzerInjectionPoint(5);
        return f0;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    f1();
FuzzerInjectionPoint(8);
    return f1();
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f0();
FuzzerInjectionPoint(11);
f0();
FuzzerInjectionPoint(12);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);