
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3(a4) {
FuzzerInjectionPoint(2);
    const v5 = Uint16Array - a4;
FuzzerInjectionPoint(3);
    const v6 = v5 - v5;
FuzzerInjectionPoint(4);
    const v10 = {

        3: a4,

        ...f3,

        __proto__: a4,

        g: "bigint",

        e: "bigint",

        o(a8, a9) {
FuzzerInjectionPoint(11);
            return this;
FuzzerInjectionPoint(12);
        },

        c: "pop",

        f: "pop",

        b: "bigint",

    };
FuzzerInjectionPoint(17);
    return v6;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f3(f3);
FuzzerInjectionPoint(20);
f3();
FuzzerInjectionPoint(21);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(22);
f3("bigint");