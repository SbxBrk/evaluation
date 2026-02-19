
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = `
FuzzerInjectionPoint(2);
    const v5 = {

        [undefined](a3, a4) {
FuzzerInjectionPoint(4);
        },

    };
FuzzerInjectionPoint(6);
    function f6(a7, a8) {
FuzzerInjectionPoint(7);
        return undefined;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
`;
FuzzerInjectionPoint(10);
eval(v0);