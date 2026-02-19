
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new BigUint64Array("MAX_VALUE", 8, 8);
FuzzerInjectionPoint(2);
const v8 = {

    h: 352585565,

    268435439: "128",

    1864: "MAX_VALUE",

    f: 8,

    set g(a7) {
FuzzerInjectionPoint(8);
    },

    b: v4,

    10000: 352585565,

};
FuzzerInjectionPoint(12);
d8.serializer.serialize(v8);