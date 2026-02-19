
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4) {
FuzzerInjectionPoint(2);
    const v13 = {

        ...a4,

        get c() {
FuzzerInjectionPoint(5);
            function f6(a7, a8) {
FuzzerInjectionPoint(6);
                a8(f2);
FuzzerInjectionPoint(7);
                return a4;
FuzzerInjectionPoint(8);
            }
FuzzerInjectionPoint(9);
            const v11 = new Promise(f6);
FuzzerInjectionPoint(10);
            v11.then(-2.220446049250313e-16, f2);
FuzzerInjectionPoint(11);
            return this;
FuzzerInjectionPoint(12);
        },

    };
FuzzerInjectionPoint(14);
    return v13;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f2(760012.9145354438, f2());