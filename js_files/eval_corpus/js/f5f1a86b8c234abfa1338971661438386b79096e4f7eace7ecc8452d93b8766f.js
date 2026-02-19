
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = {

    3585055372: "128",

    1864: "MAX_VALUE",

    ..."setMonth",

    7: "string",

    1: 1073741823,

};
FuzzerInjectionPoint(8);
d8.serializer.serialize(v5);