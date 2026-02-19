
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4) {
FuzzerInjectionPoint(2);
    const v5 = { h: a3 };
FuzzerInjectionPoint(3);
    v5.b = v5;
FuzzerInjectionPoint(4);
    v5[6] = v5;
FuzzerInjectionPoint(5);
    return v5;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f2(1000000000.0);
FuzzerInjectionPoint(8);
f2(4.2639329202060985);
FuzzerInjectionPoint(9);