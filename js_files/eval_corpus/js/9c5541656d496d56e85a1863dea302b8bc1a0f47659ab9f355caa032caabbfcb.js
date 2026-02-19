
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Int8Array(Int8Array);
FuzzerInjectionPoint(2);
const v6 = {

    h: 352585565,

    268435439: "128",

    ..."MAX_VALUE",

    get a() {
FuzzerInjectionPoint(7);
        return v1;
FuzzerInjectionPoint(8);
    },

};
FuzzerInjectionPoint(10);
d8.serializer.serialize(v6);