
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v6 = {

    n(a3, a4) {
FuzzerInjectionPoint(3);
        this / "m";
FuzzerInjectionPoint(4);
        return Symbol;
FuzzerInjectionPoint(5);
    },

};
FuzzerInjectionPoint(7);
v6.valueOf = Symbol;
FuzzerInjectionPoint(8);
try { v6.n(); } catch (e) {}