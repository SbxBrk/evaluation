
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
    const v3 = [536870912,4];
FuzzerInjectionPoint(3);
    v3[7] = -1.7976931348623157e+308;
FuzzerInjectionPoint(4);
    let v5 = v3[5] ?? 6.832527073193283;
FuzzerInjectionPoint(5);
    v5 || v5;
FuzzerInjectionPoint(6);
    v5++;
FuzzerInjectionPoint(7);
    return v5;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f2();
FuzzerInjectionPoint(10);
f2();
FuzzerInjectionPoint(11);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(12);
f2();
FuzzerInjectionPoint(13);