
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    for (const v2 in "2") {
FuzzerInjectionPoint(3);
        try {
FuzzerInjectionPoint(4);
        const t0 = "MIN_VALUE";
FuzzerInjectionPoint(5);
        t0();
FuzzerInjectionPoint(6);
        } catch (e) {}
FuzzerInjectionPoint(7);
        let v5 = 0;
FuzzerInjectionPoint(8);
        do {
FuzzerInjectionPoint(9);
            [v5,"2"];
FuzzerInjectionPoint(10);
            v5++;
FuzzerInjectionPoint(11);
        } while (v5 < 9)
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    return "2";
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f0();
FuzzerInjectionPoint(16);
f0();
FuzzerInjectionPoint(17);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(18);
f0();
FuzzerInjectionPoint(19);