
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = {

    get g() {
FuzzerInjectionPoint(3);
        return this;
FuzzerInjectionPoint(4);
    },

};
FuzzerInjectionPoint(6);
const v5 = {

    get unscopables() {
FuzzerInjectionPoint(8);
        return this.constructor.seal(v1);
FuzzerInjectionPoint(9);
    },

};
FuzzerInjectionPoint(11);
delete v1.g;
FuzzerInjectionPoint(12);
v5.unscopables;
FuzzerInjectionPoint(13);
v5.unscopables %= Float64Array;