
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v17 = {

        [f0]: f0,

        type: "toGMTString",

        f: "toGMTString",

        o(a4, a5) {
FuzzerInjectionPoint(7);
            return "E";
FuzzerInjectionPoint(8);
        },

        g: "toGMTString",

        ["toGMTString"](a7, a8, a9) {
FuzzerInjectionPoint(11);
        },

        getOwnPropertyDescriptor: f0,

        c: "E",

        d: "toGMTString",

        h: "toGMTString",

        set e(a11) {
FuzzerInjectionPoint(17);
        },

        p(a13, a14) {
FuzzerInjectionPoint(19);
            return f0;
FuzzerInjectionPoint(20);
        },

        set a(a16) {
FuzzerInjectionPoint(22);
        },

    };
FuzzerInjectionPoint(24);
    return v17;
FuzzerInjectionPoint(25);
}
FuzzerInjectionPoint(26);
const v18 = f0();
FuzzerInjectionPoint(27);
function f19(a20, a21, a22) {
FuzzerInjectionPoint(28);
    const v24 = {

        ...v18,

        next() {
FuzzerInjectionPoint(31);
            return a21;
FuzzerInjectionPoint(32);
        },

    };
FuzzerInjectionPoint(34);
    class C25 {

    }
FuzzerInjectionPoint(36);
    return f0;
FuzzerInjectionPoint(37);
}
FuzzerInjectionPoint(38);
f19(f0, v18, v18);
FuzzerInjectionPoint(39);
const v27 = f19();
FuzzerInjectionPoint(40);
%OptimizeFunctionOnNextCall(f19);
FuzzerInjectionPoint(41);
f19(f0, v18, v27);