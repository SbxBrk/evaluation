
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = { maxByteLength: 1991073765 };
FuzzerInjectionPoint(2);
const v6 = {

    maxByteLength: 7,

    type: "getDay",

    e: v3,

    set c(a5) {
FuzzerInjectionPoint(7);
    },

};
FuzzerInjectionPoint(9);
const v8 = d8.serializer;
FuzzerInjectionPoint(10);
const t9 = v8.serialize;
FuzzerInjectionPoint(11);
v8.deserialize(t9(v6));