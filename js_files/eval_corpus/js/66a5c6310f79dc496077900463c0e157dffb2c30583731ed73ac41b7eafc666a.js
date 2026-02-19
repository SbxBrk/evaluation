
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = [[129]];
FuzzerInjectionPoint(2);
function f5(a6, a7) {
FuzzerInjectionPoint(3);
    const v10 = new Map();
FuzzerInjectionPoint(4);
    const v14 = {

        h: 536870889,

        268435439: "128",

        1864: a6,

        f: -59638,

        set g(a13) {
FuzzerInjectionPoint(10);
        },

        b: v10,

        10000: 352585565,

    };
FuzzerInjectionPoint(14);
    return d8.serializer.serialize(v14);
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f5(129, f5);
FuzzerInjectionPoint(17);
f5(v3);