
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [33178,-1538714954,-536870912,288788482,-4096];
FuzzerInjectionPoint(2);
const v3 = {

    __proto__: null,

    n() {
FuzzerInjectionPoint(5);
        super.c = v0;
FuzzerInjectionPoint(6);
        return this;
FuzzerInjectionPoint(7);
    },

};
FuzzerInjectionPoint(9);
try { v3.n(); } catch (e) {}