
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = {

    get g() {
FuzzerInjectionPoint(3);
        return this;
FuzzerInjectionPoint(4);
    },

    10: 2117885403,

};
FuzzerInjectionPoint(7);
const v6 = {

    get unscopables() {
FuzzerInjectionPoint(9);
        const v4 = this.constructor;
FuzzerInjectionPoint(10);
        v4.seal(v2);
FuzzerInjectionPoint(11);
        return v4;
FuzzerInjectionPoint(12);
    },

};
FuzzerInjectionPoint(14);
v6.unscopables;
FuzzerInjectionPoint(15);
v6.unscopables %= Float64Array;