
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v8 = {

        c: "255",

        set d(a4) {
FuzzerInjectionPoint(5);
            for (let v5 = 0; v5 < 32; v5++) {
FuzzerInjectionPoint(6);
                this["p" + v5] = v5;
FuzzerInjectionPoint(7);
            }
FuzzerInjectionPoint(8);
        },

        h: -1073741824,

        execution: "255",

        type: "255",

        e: -1073741824,

    };
FuzzerInjectionPoint(14);
    v8.d = v8;
FuzzerInjectionPoint(15);
    return v8;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
const v9 = f0();
FuzzerInjectionPoint(18);
function f10(a11, a12) {
FuzzerInjectionPoint(19);
    const v17 = {

        set f(a14) {
FuzzerInjectionPoint(21);
        },

        ...a12,

        [a12]: a11,

        g: f0,

        b: f0,

        valueOf(a16) {
FuzzerInjectionPoint(27);
            return a11;
FuzzerInjectionPoint(28);
        },

        has: f0,

    };
FuzzerInjectionPoint(31);
    return v17;
FuzzerInjectionPoint(32);
}
FuzzerInjectionPoint(33);
f10(f0, f10(f0, v9));