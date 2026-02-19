
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let v0 = 0; v0 < 10; v0++) {
FuzzerInjectionPoint(2);
    function f2() {
FuzzerInjectionPoint(3);
        for (let v3 = 0; v3 < 5; v3++) {
FuzzerInjectionPoint(4);
            const v4 = v3 >>> v3;
FuzzerInjectionPoint(5);
            try { v3(); } catch (e) {}
FuzzerInjectionPoint(6);
            Array(v4);
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
        return v0;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    f2();
FuzzerInjectionPoint(11);
    f2();
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);