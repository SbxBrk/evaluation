
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    const v11 = {

        get g() {
FuzzerInjectionPoint(4);
            function f5(a6, a7) {
FuzzerInjectionPoint(5);
                return this;
FuzzerInjectionPoint(6);
            }
FuzzerInjectionPoint(7);
            f5().Realm.global(7.999459508757233e+307);
FuzzerInjectionPoint(8);
            return f1;
FuzzerInjectionPoint(9);
        },

        ...a2,

    };
FuzzerInjectionPoint(12);
    return v11;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f1(f1());