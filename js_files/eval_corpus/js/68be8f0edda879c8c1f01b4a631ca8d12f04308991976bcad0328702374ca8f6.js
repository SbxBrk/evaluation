
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3) {
FuzzerInjectionPoint(2);
    const v10 = {

        3: a3,

        ...f2,

        __proto__: a3,

        g: "bigint",

        valueOf(a5, a6) {
FuzzerInjectionPoint(8);
            return this;
FuzzerInjectionPoint(9);
        },

        e: "bigint",

        o(a8, a9) {
FuzzerInjectionPoint(12);
            return f2;
FuzzerInjectionPoint(13);
        },

        c: "pop",

        b: "bigint",

    };
FuzzerInjectionPoint(17);
    v10.f = v10;
FuzzerInjectionPoint(18);
    const v12 = {

        get e() {
FuzzerInjectionPoint(20);
            return f2;
FuzzerInjectionPoint(21);
        },

    };
FuzzerInjectionPoint(23);
    return "bigint";
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
f2();
FuzzerInjectionPoint(26);
f2(f2);
FuzzerInjectionPoint(27);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(28);
f2();