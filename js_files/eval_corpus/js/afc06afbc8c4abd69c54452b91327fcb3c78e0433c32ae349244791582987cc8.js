
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
-4294967297n | -4294967297n;
FuzzerInjectionPoint(2);
function f5() {
FuzzerInjectionPoint(3);
    for (const v7 in "2") {
FuzzerInjectionPoint(4);
        try {
FuzzerInjectionPoint(5);
            for (let i = 0; i < 100; i++) {
FuzzerInjectionPoint(6);
                const t5 = "MIN_VALUE";
FuzzerInjectionPoint(7);
                t5.d = "MIN_VALUE";
FuzzerInjectionPoint(8);
                v7 ^ -1;
FuzzerInjectionPoint(9);
            }
FuzzerInjectionPoint(10);
        } catch(e10) {
FuzzerInjectionPoint(11);
        } finally {
FuzzerInjectionPoint(12);
            let v11;
FuzzerInjectionPoint(13);
            try {
FuzzerInjectionPoint(14);
            const t0 = "MIN_VALUE";
FuzzerInjectionPoint(15);
            v11 = t0();
FuzzerInjectionPoint(16);
            } catch (e) {}
FuzzerInjectionPoint(17);
            v11 ?? v11;
FuzzerInjectionPoint(18);
        }
FuzzerInjectionPoint(19);
    }
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
f5();
FuzzerInjectionPoint(22);
f5();
FuzzerInjectionPoint(23);
f5();
FuzzerInjectionPoint(24);