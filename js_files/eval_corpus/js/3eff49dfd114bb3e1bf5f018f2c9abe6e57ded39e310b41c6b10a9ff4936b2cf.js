
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    let v1 = -2.220446049250313e-16;
FuzzerInjectionPoint(3);
    function f2() {
FuzzerInjectionPoint(4);
        return ++v1;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    f2();
FuzzerInjectionPoint(7);
    f2();
FuzzerInjectionPoint(8);
    return f0;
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