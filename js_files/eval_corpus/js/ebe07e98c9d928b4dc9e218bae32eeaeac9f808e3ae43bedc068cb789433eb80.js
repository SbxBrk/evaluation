
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
    const t1 = "-2147483649";
FuzzerInjectionPoint(3);
    t1.length -= 137020379;
FuzzerInjectionPoint(4);
    return f2;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f2();
FuzzerInjectionPoint(7);
%OptimizeMaglevOnNextCall(f2());
FuzzerInjectionPoint(8);
f2();
FuzzerInjectionPoint(9);