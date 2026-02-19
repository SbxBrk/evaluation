
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    const v10 = {

        get f() {
FuzzerInjectionPoint(4);
            function f4(a5, a6) {
FuzzerInjectionPoint(5);
                return this;
FuzzerInjectionPoint(6);
            }
FuzzerInjectionPoint(7);
            const v7 = f4();
FuzzerInjectionPoint(8);
            const v8 = v7.Realm;
FuzzerInjectionPoint(9);
            try { v8.global(); } catch (e) {}
FuzzerInjectionPoint(10);
            return v7;
FuzzerInjectionPoint(11);
        },

        ...a1,

    };
FuzzerInjectionPoint(14);
    return v10;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f0(f0());