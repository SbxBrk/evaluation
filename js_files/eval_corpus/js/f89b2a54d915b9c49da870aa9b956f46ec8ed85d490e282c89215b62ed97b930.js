
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v7 = {

    n(a1, a2, a3) {
FuzzerInjectionPoint(3);
        const v4 = this.__lookupSetter__();
FuzzerInjectionPoint(4);
        const t1 = this.n;
FuzzerInjectionPoint(5);
        return t1(v4);
FuzzerInjectionPoint(6);
    },

};
FuzzerInjectionPoint(8);
try { v7.n(); } catch (e) {}