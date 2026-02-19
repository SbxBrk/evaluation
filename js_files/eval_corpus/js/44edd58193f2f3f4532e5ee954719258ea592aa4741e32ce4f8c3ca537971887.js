
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3(a4, a5) {
FuzzerInjectionPoint(2);
    const v14 = {

        ...a5,

        get c() {
FuzzerInjectionPoint(5);
            function f7(a8, a9) {
FuzzerInjectionPoint(6);
                a9(-12);
FuzzerInjectionPoint(7);
                return a5;
FuzzerInjectionPoint(8);
            }
FuzzerInjectionPoint(9);
            const v12 = new Promise(f7);
FuzzerInjectionPoint(10);
            v12.then(-2.220446049250313e-16, f3);
FuzzerInjectionPoint(11);
            return a4;
FuzzerInjectionPoint(12);
        },

    };
FuzzerInjectionPoint(14);
    return v14;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f3(760012.9145354438, f3(-2.220446049250313e-16, -2.220446049250313e-16));