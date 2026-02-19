
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new Float64Array(164, 164);
FuzzerInjectionPoint(2);
for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(3);
    for (const v9 of v5) {
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    function F10() {
FuzzerInjectionPoint(6);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    const v12 = new F10();
FuzzerInjectionPoint(9);
    for (let v13 = 0; v13 < 5; v13++) {
FuzzerInjectionPoint(10);
        try { v12(); } catch (e) {}
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);