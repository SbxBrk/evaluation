
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

}
FuzzerInjectionPoint(3);
const v4 = new C3();
FuzzerInjectionPoint(4);
const v8 = {

    h: 352585565,

    268435439: "128",

    1864: "MAX_VALUE",

    f: -59638,

    set g(a7) {
FuzzerInjectionPoint(10);
    },

    b: v4,

    e: 352585565,

    10000: 352585565,

};
FuzzerInjectionPoint(15);
d8.serializer.serialize(v8);