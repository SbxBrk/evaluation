
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v7 = {

        [-1000000000000.0]: "unshift",

        h: "unshift",

        ..."-13",

        ["unshift"]: -1000000000000.0,

        __proto__: "-13",

        2882031179: f0,

        g: "unshift",

        e: -1000000000000.0,

        ["-13"](a5, a6) {
FuzzerInjectionPoint(12);
        },

    };
FuzzerInjectionPoint(14);
    return v7;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
function f8() {
FuzzerInjectionPoint(17);
    function f9(a10) {
FuzzerInjectionPoint(18);
        const v11 = { a: f9 };
FuzzerInjectionPoint(19);
        return a10;
FuzzerInjectionPoint(20);
    }
FuzzerInjectionPoint(21);
    const v12 = f0();
FuzzerInjectionPoint(22);
    v12 << v12;
FuzzerInjectionPoint(23);
}
FuzzerInjectionPoint(24);
f8();
FuzzerInjectionPoint(25);
f8();
FuzzerInjectionPoint(26);
%OptimizeMaglevOnNextCall(f8);
FuzzerInjectionPoint(27);
f8();