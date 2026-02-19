
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    const v6 = constructor();
FuzzerInjectionPoint(3);
    const v8 = v6.Intl.Segmenter;
FuzzerInjectionPoint(4);
    const v9 = new v8(v8, f1, 16);
FuzzerInjectionPoint(5);
    v9.segment(a3).containing(16);
FuzzerInjectionPoint(6);
    return v6;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f1(f1, f1);
FuzzerInjectionPoint(9);