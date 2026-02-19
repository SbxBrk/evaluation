
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = {

    get unscopables() {
FuzzerInjectionPoint(3);
        const v2 = this.constructor;
FuzzerInjectionPoint(4);
        try { v2.constructor(v2); } catch (e) {}
FuzzerInjectionPoint(5);
        try { v2.defineProperties(Uint16Array, this); } catch (e) {}
FuzzerInjectionPoint(6);
        return Uint16Array;
FuzzerInjectionPoint(7);
    },

};
FuzzerInjectionPoint(9);
v5.unscopables;