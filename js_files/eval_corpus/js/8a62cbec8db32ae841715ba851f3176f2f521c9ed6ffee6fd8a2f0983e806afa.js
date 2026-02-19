
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = {

    get g() {
FuzzerInjectionPoint(3);
        return 2117885403;
FuzzerInjectionPoint(4);
    },

    10: 2117885403,

};
FuzzerInjectionPoint(7);
const v6 = {

    get unscopables() {
FuzzerInjectionPoint(9);
        this.constructor.seal(v2);
FuzzerInjectionPoint(10);
        return v2;
FuzzerInjectionPoint(11);
    },

};
FuzzerInjectionPoint(13);
v6.unscopables;