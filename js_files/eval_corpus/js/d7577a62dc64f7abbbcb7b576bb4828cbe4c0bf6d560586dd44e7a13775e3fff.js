
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = {

    get unscopables() {
FuzzerInjectionPoint(3);
        const v2 = this.constructor;
FuzzerInjectionPoint(4);
        try { v2.defineProperties(Uint16Array, this); } catch (e) {}
FuzzerInjectionPoint(5);
        return this;
FuzzerInjectionPoint(6);
    },

};
FuzzerInjectionPoint(8);
v4.e = v4;
FuzzerInjectionPoint(9);
v4.unscopables;