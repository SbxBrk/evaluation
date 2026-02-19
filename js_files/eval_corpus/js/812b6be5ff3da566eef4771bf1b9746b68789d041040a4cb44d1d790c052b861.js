
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1(a3) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.c = -27126n;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v4 = new F1(F1);
FuzzerInjectionPoint(6);
const v11 = {

    h: -59638,

    268435439: "pLjV2",

    1864: "MAX_VALUE",

    f: -59638,

    set g(a10) {
FuzzerInjectionPoint(12);
    },

    b: v4,

    10000: 352585565,

};
FuzzerInjectionPoint(16);
d8.serializer.serialize(v11);