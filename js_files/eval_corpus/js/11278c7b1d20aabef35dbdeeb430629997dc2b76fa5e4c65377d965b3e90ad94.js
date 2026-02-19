
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let v0 = 0; v0 < 5; v0++) {
FuzzerInjectionPoint(2);
    function f1(a2) {
FuzzerInjectionPoint(3);
        class C3 {

        }
FuzzerInjectionPoint(5);
        const v6 = new FinalizationRegistry(Date);
FuzzerInjectionPoint(6);
        const v7 = v6.register(C3);
FuzzerInjectionPoint(7);
        function f8(a9, a10) {
FuzzerInjectionPoint(8);
            v6.unregister(a9);
FuzzerInjectionPoint(9);
            return v7;
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
        const v14 = {

            valueOf(a13) {
FuzzerInjectionPoint(13);
                return f1;
FuzzerInjectionPoint(14);
            },

        };
FuzzerInjectionPoint(16);
        return v14;
FuzzerInjectionPoint(17);
    }
FuzzerInjectionPoint(18);
    f1(f1).valueOf();
FuzzerInjectionPoint(19);
    gc();
FuzzerInjectionPoint(20);
}