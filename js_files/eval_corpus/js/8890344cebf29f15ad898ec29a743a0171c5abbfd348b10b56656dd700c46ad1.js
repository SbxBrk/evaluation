
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v2 = [536870912,4];
FuzzerInjectionPoint(3);
    v2[7] = 6.832527073193283;
FuzzerInjectionPoint(4);
    const v4 = v2[5] ?? 6.832527073193283;
FuzzerInjectionPoint(5);
    const v7 = new Float64Array(3);
FuzzerInjectionPoint(6);
    v7[1] = v7;
FuzzerInjectionPoint(7);
    v4 + v4;
FuzzerInjectionPoint(8);
    return Float64Array;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f1();
FuzzerInjectionPoint(11);
f1();
FuzzerInjectionPoint(12);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(13);
f1();
FuzzerInjectionPoint(14);