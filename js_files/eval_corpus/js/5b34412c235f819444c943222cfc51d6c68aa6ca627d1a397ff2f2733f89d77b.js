
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = {

    toString(a3) {
FuzzerInjectionPoint(3);
        return a3;
FuzzerInjectionPoint(4);
    },

    b: 1345854090,

    h: "toString",

};
FuzzerInjectionPoint(8);
function f8(a9) {
FuzzerInjectionPoint(9);
    const v12 = {

        ["4"](a11) {
FuzzerInjectionPoint(11);
        },

        ...v4,

        g: BigUint64Array,

        b: 268435456,

        f: a9,

    };
FuzzerInjectionPoint(17);
    v12.b;
FuzzerInjectionPoint(18);
    %OptimizeFunctionOnNextCall(f8);
FuzzerInjectionPoint(19);
    return a9;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
f8("toString");
FuzzerInjectionPoint(22);
f8();
FuzzerInjectionPoint(23);
f8(1345854090);