
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4) {
FuzzerInjectionPoint(2);
    const v15 = {

        ...a4,

        get c() {
FuzzerInjectionPoint(5);
            function f6(a7, a8) {
FuzzerInjectionPoint(6);
                a8(a4, 760012.9145354438, a7);
FuzzerInjectionPoint(7);
                gc();
FuzzerInjectionPoint(8);
                return a7;
FuzzerInjectionPoint(9);
            }
FuzzerInjectionPoint(10);
            const v13 = new Promise(f6);
FuzzerInjectionPoint(11);
            v13.then(-2.220446049250313e-16, f2);
FuzzerInjectionPoint(12);
            return Promise;
FuzzerInjectionPoint(13);
        },

    };
FuzzerInjectionPoint(15);
    return v15;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f2(760012.9145354438, f2(-2.220446049250313e-16, 760012.9145354438));