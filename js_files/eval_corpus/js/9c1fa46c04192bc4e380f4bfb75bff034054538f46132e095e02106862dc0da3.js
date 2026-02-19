
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = `
FuzzerInjectionPoint(2);
    const v7 = {

        ["xdY"](a3) {
FuzzerInjectionPoint(4);
            try {
FuzzerInjectionPoint(5);
                super.asIntN();
FuzzerInjectionPoint(6);
            } catch(e5) {
FuzzerInjectionPoint(7);
                e5.stack;
FuzzerInjectionPoint(8);
            }
FuzzerInjectionPoint(9);
        },

    };
FuzzerInjectionPoint(11);
    v7.xdY();
FuzzerInjectionPoint(12);
`;
FuzzerInjectionPoint(13);
eval(v0);