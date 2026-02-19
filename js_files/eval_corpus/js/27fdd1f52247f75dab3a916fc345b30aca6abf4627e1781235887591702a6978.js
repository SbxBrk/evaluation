
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v1 = [536870912,4];
FuzzerInjectionPoint(3);
    v1.flat()[1];
FuzzerInjectionPoint(4);
    const v5 = 0 !== 0;
FuzzerInjectionPoint(5);
    const v6 = !v5;
FuzzerInjectionPoint(6);
    const v7 = v6 || v6;
FuzzerInjectionPoint(7);
    v5 && v5;
FuzzerInjectionPoint(8);
    v1 ?? v1;
FuzzerInjectionPoint(9);
    return v7;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f0();
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(14);
f0();
FuzzerInjectionPoint(15);