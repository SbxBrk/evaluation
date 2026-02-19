
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v7 = {

    p(a1, a2) {
FuzzerInjectionPoint(3);
        try { this.p(); } catch (e) {}
FuzzerInjectionPoint(4);
        eval("");
FuzzerInjectionPoint(5);
        return a2;
FuzzerInjectionPoint(6);
    },

};
FuzzerInjectionPoint(8);
v7.p(v7, v7);