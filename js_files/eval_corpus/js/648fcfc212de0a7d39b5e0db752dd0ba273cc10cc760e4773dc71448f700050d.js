
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Float32Array();
FuzzerInjectionPoint(2);
class C5 {

}
FuzzerInjectionPoint(4);
const v6 = new C5();
FuzzerInjectionPoint(5);
const v10 = {

    h: 352585565,

    268435439: "128",

    1864: "MAX_VALUE",

    f: 8,

    set g(a9) {
FuzzerInjectionPoint(11);
    },

    b: v6,

    e: v1,

    10000: 352585565,

};
FuzzerInjectionPoint(16);
d8.serializer.serialize(v10);