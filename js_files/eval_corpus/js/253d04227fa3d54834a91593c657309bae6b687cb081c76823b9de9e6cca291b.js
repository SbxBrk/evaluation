
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f4(a5, a6) {
FuzzerInjectionPoint(2);
    const v11 = {

        c: a5,

        ...undefined,

        get g() {
FuzzerInjectionPoint(6);
            return this;
FuzzerInjectionPoint(7);
        },

        [536870889](a9, a10) {

        },

    };
FuzzerInjectionPoint(11);
    return a5;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f4(-238285925);
FuzzerInjectionPoint(14);
f4(-9007199254740991);