
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new BigUint64Array(0, 8);
FuzzerInjectionPoint(2);
const v9 = {

    h: 352585565,

    268435439: "128",

    f: 8,

    set g(a8) {
FuzzerInjectionPoint(7);
    },

    b: v5,

    g: 41366n,

    10000: 352585565,

};
FuzzerInjectionPoint(12);
v9[1864] = v9;
FuzzerInjectionPoint(13);
v9[5] = 0;
FuzzerInjectionPoint(14);
d8.serializer.serialize(v9);