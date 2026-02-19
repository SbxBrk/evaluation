
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v12 = {

    o(a2, a3, a4, a5) {
FuzzerInjectionPoint(3);
        const v10 = {

            set a(a7) {
FuzzerInjectionPoint(5);
                eval(a7);
FuzzerInjectionPoint(6);
            },

        };
FuzzerInjectionPoint(8);
        return a4;
FuzzerInjectionPoint(9);
    },

};
FuzzerInjectionPoint(11);
this.console.info(v12, v12, Date);