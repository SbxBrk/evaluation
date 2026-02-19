
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    class C2 {

    }
FuzzerInjectionPoint(4);
    const v5 = new FinalizationRegistry(Date);
FuzzerInjectionPoint(5);
    v5.register(FinalizationRegistry);
FuzzerInjectionPoint(6);
    v5.register(C2);
FuzzerInjectionPoint(7);
    function f8(a9, a10) {
FuzzerInjectionPoint(8);
        return v5.unregister();
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    const v14 = {

        valueOf(a13) {
FuzzerInjectionPoint(12);
            return FinalizationRegistry;
FuzzerInjectionPoint(13);
        },

    };
FuzzerInjectionPoint(15);
    return v14;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f0().valueOf();
FuzzerInjectionPoint(18);
gc();