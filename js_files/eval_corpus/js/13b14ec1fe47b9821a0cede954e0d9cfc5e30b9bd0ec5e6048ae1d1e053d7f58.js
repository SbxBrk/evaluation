
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = 9007199254740992n * 9007199254740992n;
FuzzerInjectionPoint(2);
const v7 = {

    n(a3, a4, a5, a6) {
FuzzerInjectionPoint(4);
        a3 **= a3;
FuzzerInjectionPoint(5);
        return v1;
FuzzerInjectionPoint(6);
    },

};
FuzzerInjectionPoint(8);
try { v7.n(v1); } catch (e) {}