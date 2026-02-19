
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [-757360189];
FuzzerInjectionPoint(2);
const v6 = {

    n(a4, a5) {
FuzzerInjectionPoint(4);
        Object.defineProperty(v2, "length", { writable: true, configurable: true, value: null });
FuzzerInjectionPoint(5);
        return this;
FuzzerInjectionPoint(6);
    },

};
FuzzerInjectionPoint(8);
try { v6.n(); } catch (e) {}