
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = `
FuzzerInjectionPoint(2);
    function F1(a3, a4, a5, a6) {
FuzzerInjectionPoint(3);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
        const v13 = {

            ["xdY"](a9) {
FuzzerInjectionPoint(6);
                try {
FuzzerInjectionPoint(7);
                    super.asIntN();
FuzzerInjectionPoint(8);
                } catch(e11) {
FuzzerInjectionPoint(9);
                    e11.stack;
FuzzerInjectionPoint(10);
                }
FuzzerInjectionPoint(11);
            },

        };
FuzzerInjectionPoint(13);
        v13.xdY();
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    new F1();
FuzzerInjectionPoint(16);
`;
FuzzerInjectionPoint(17);
eval(v0);