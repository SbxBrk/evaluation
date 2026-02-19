
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = {

    n(a2, a3, a4) {
FuzzerInjectionPoint(3);
        return "if";
FuzzerInjectionPoint(4);
    },

};
FuzzerInjectionPoint(6);
const v7 = v5.n.constructor;
FuzzerInjectionPoint(7);
try { v7("if"); } catch (e) {}