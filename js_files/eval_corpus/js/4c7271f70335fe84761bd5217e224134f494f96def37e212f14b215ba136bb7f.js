
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    constructor(a5, a6) {
FuzzerInjectionPoint(3);
        const v8 = new Date();
FuzzerInjectionPoint(4);
        return v8;
FuzzerInjectionPoint(5);
    }

}
FuzzerInjectionPoint(7);
const v9 = new C3();
FuzzerInjectionPoint(8);
const v13 = {

    h: 352585565,

    268435439: "128",

    1864: "MAX_VALUE",

    f: 8,

    set g(a12) {
FuzzerInjectionPoint(14);
    },

    b: v9,

    10000: 352585565,

};
FuzzerInjectionPoint(18);
d8.serializer.serialize(v13);