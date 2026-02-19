
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C4 {

}
FuzzerInjectionPoint(3);
const v5 = new C4();
FuzzerInjectionPoint(4);
const v9 = {

    h: -9007199254740990,

    268435439: "128",

    1864: "MAX_VALUE",

    f: -59638,

    set g(a8) {
FuzzerInjectionPoint(10);
    },

    b: v5,

    10000: 352585565,

};
FuzzerInjectionPoint(14);
d8.serializer.serialize(v9);