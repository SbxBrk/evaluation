
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Int8Array(256);
FuzzerInjectionPoint(2);
function f16(a17) {
FuzzerInjectionPoint(3);
    const v18 = Uint16Array - a17;
FuzzerInjectionPoint(4);
    const v19 = v18 - v18;
FuzzerInjectionPoint(5);
    const v29 = {

        3: a17,

        ..."eTr",

        __proto__: a17,

        g: "bigint",

        valueOf(a21, a22) {
FuzzerInjectionPoint(11);
            super.a;
FuzzerInjectionPoint(12);
            %VerifyType(a17);
FuzzerInjectionPoint(13);
        },

        e: "bigint",

        o(a25, a26) {
FuzzerInjectionPoint(16);
        },

        [255](a28) {
FuzzerInjectionPoint(18);
        },

        c: "pop",

        f: "pop",

        b: "bigint",

    };
FuzzerInjectionPoint(23);
    return v19;
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
f16();
FuzzerInjectionPoint(26);
f16(Math);
FuzzerInjectionPoint(27);
%OptimizeFunctionOnNextCall(f16);
FuzzerInjectionPoint(28);
f16();