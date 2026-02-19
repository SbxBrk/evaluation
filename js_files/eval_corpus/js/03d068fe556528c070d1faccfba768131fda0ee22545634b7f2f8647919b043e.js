
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [];
FuzzerInjectionPoint(2);
const v7 = {

    ...v1,

    get b() {
FuzzerInjectionPoint(5);
        this[Symbol] = Uint16Array;
FuzzerInjectionPoint(6);
    },

    get f() {
FuzzerInjectionPoint(8);
        return v1;
FuzzerInjectionPoint(9);
    },

    set e(a6) {
FuzzerInjectionPoint(11);
    },

};
FuzzerInjectionPoint(13);
d8.serializer.serialize(v7);