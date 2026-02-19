
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    function f5(a6, a7, a8) {
FuzzerInjectionPoint(3);
        const t2 = constructor(127).Intl.Segmenter;
FuzzerInjectionPoint(4);
        const v14 = new t2();
FuzzerInjectionPoint(5);
        const v15 = v14.segment(a7);
FuzzerInjectionPoint(6);
        v15.containing(129);
FuzzerInjectionPoint(7);
        v15.containing(127);
FuzzerInjectionPoint(8);
        return a2;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    f5(f5, f5);
FuzzerInjectionPoint(11);
    return a2;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f1.call(127, f1, 127);
FuzzerInjectionPoint(14);