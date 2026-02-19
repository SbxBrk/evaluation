
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
function f5(a6) {
FuzzerInjectionPoint(4);
    const v7 = Uint16Array - a6;
FuzzerInjectionPoint(5);
    C1[83.05891337575599];
FuzzerInjectionPoint(6);
    const v10 = {};
FuzzerInjectionPoint(7);
    try {
FuzzerInjectionPoint(8);
        v10.o(v10);
FuzzerInjectionPoint(9);
    } catch(e12) {
FuzzerInjectionPoint(10);
        e12.stack = e12;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    const v13 = v7 - v7;
FuzzerInjectionPoint(13);
    const v23 = {

        3: a6,

        ...f5,

        __proto__: a6,

        g: "bigint",

        e: "bigint",

        o(a15, a16) {
FuzzerInjectionPoint(20);
            return 83.05891337575599;
FuzzerInjectionPoint(21);
        },

        c: "pop",

        f: "pop",

        [83.05891337575599]: 10,

        type: "bigint",

        ..."bigint",

        ["bigint"](a18, a19, a20, a21) {
FuzzerInjectionPoint(28);
            super[C1];
FuzzerInjectionPoint(29);
        },

        b: "bigint",

    };
FuzzerInjectionPoint(32);
    return v13;
FuzzerInjectionPoint(33);
}
FuzzerInjectionPoint(34);
f5(f5);
FuzzerInjectionPoint(35);
f5();
FuzzerInjectionPoint(36);
%OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(37);
f5();