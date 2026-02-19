
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [];
FuzzerInjectionPoint(2);
const v6 = {

    ...v1,

    get b() {
FuzzerInjectionPoint(5);
        this[Symbol] = Uint16Array;
FuzzerInjectionPoint(6);
        return v1;
FuzzerInjectionPoint(7);
    },

    set e(a5) {
FuzzerInjectionPoint(9);
    },

};
FuzzerInjectionPoint(11);
d8.serializer.serialize(v6);