
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    function f5(a6) {
FuzzerInjectionPoint(3);
        const t2 = {};
FuzzerInjectionPoint(4);
        t2.f = a2;
FuzzerInjectionPoint(5);
        return "copyWithin";
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    const v12 = a2 && 1;
FuzzerInjectionPoint(8);
    const v13 = 1 >> v12;
FuzzerInjectionPoint(9);
    1 && v12;
FuzzerInjectionPoint(10);
    a2++;
FuzzerInjectionPoint(11);
    return v13;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);