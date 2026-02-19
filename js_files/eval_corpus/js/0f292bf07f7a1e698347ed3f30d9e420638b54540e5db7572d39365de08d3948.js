
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = "bigint";
FuzzerInjectionPoint(2);
function f5(a6) {
FuzzerInjectionPoint(3);
    const v7 = a6 - a6;
FuzzerInjectionPoint(4);
    v7 - v7;
FuzzerInjectionPoint(5);
    const v18 = {

        3: a6,

        ..."eTr",

        __proto__: a6,

        g: "pop",

        valueOf(a10, a11) {
FuzzerInjectionPoint(11);
            super.a;
FuzzerInjectionPoint(12);
            %VerifyType(a6);
FuzzerInjectionPoint(13);
        },

        e: v1,

        o(a14, a15) {
FuzzerInjectionPoint(16);
            return v1;
FuzzerInjectionPoint(17);
        },

        [255](a17) {
FuzzerInjectionPoint(19);
            v1 &= v1;
FuzzerInjectionPoint(20);
        },

        c: "pop",

        f: "pop",

        b: v1,

    };
FuzzerInjectionPoint(25);
    return 255;
FuzzerInjectionPoint(26);
}
FuzzerInjectionPoint(27);
f5(f5);
FuzzerInjectionPoint(28);
f5(Math);
FuzzerInjectionPoint(29);
%OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(30);
f5(v1);