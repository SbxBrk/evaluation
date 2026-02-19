
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    const t1 = constructor().Intl.Segmenter;
FuzzerInjectionPoint(3);
    const v10 = new t1();
FuzzerInjectionPoint(4);
    const v11 = v10.segment(a3);
FuzzerInjectionPoint(5);
    v11.containing(129);
FuzzerInjectionPoint(6);
    return v11.containing(16);
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f1(f1, f1);
FuzzerInjectionPoint(9);