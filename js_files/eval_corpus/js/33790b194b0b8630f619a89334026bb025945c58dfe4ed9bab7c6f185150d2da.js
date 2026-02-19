
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
    const v3 = [536870912,4];
FuzzerInjectionPoint(3);
    v3[7] = 6.832527073193283;
FuzzerInjectionPoint(4);
    v3[5] ** 1.0;
FuzzerInjectionPoint(5);
    return 1.0;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f2();
FuzzerInjectionPoint(8);
f2();
FuzzerInjectionPoint(9);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(10);
f2();
FuzzerInjectionPoint(11);