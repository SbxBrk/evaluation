
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 86;
FuzzerInjectionPoint(2);
v0--;
FuzzerInjectionPoint(3);
for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(4);
    function F2() {
FuzzerInjectionPoint(5);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    F2.constructor;
FuzzerInjectionPoint(8);
    for (let v6 = 0; v6 < 1000; v6++) {
FuzzerInjectionPoint(9);
        typeof v6;
FuzzerInjectionPoint(10);
        ("bigint").slice(v6);
FuzzerInjectionPoint(11);
        try { F2(); } catch (e) {}
FuzzerInjectionPoint(12);
        v6++;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);