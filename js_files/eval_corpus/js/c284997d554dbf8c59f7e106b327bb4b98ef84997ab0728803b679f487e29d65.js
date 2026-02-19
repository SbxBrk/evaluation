
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new Date();

const v5 = {};

v5.b = v4;

const v9 = SuppressedError();

const v10 = {

    f: -65536,

    [-947857730]: 4,

    13: v5,

    c: 16,

    a: "-1131963997",

    h: v9,

};

d8.serializer.serialize(v10);