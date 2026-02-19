
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
function f4(a5) {
FuzzerInjectionPoint(4);
    const v16 = {

        3: a5,

        ...f4,

        __proto__: a5,

        g: "bigint",

        e: "bigint",

        o(a8, a9) {
FuzzerInjectionPoint(11);
            return a5;
FuzzerInjectionPoint(12);
        },

        c: "pop",

        f: "pop",

        [83.05891337575599]: 10,

        type: "bigint",

        ["bigint"](a11, a12, a13, a14) {
FuzzerInjectionPoint(18);
            super[C1];
FuzzerInjectionPoint(19);
        },

    };
FuzzerInjectionPoint(21);
    v16.bigint();
FuzzerInjectionPoint(22);
    return a5;
FuzzerInjectionPoint(23);
}
FuzzerInjectionPoint(24);
f4(f4);
FuzzerInjectionPoint(25);
f4();
FuzzerInjectionPoint(26);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(27);
f4();