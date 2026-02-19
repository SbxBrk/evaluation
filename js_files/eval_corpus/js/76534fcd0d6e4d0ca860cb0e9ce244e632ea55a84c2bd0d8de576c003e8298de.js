
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3) {
FuzzerInjectionPoint(2);
    const v7 = {

        g: a3,

        toString(a5, a6) {
FuzzerInjectionPoint(5);
            return a3;
FuzzerInjectionPoint(6);
        },

        ["d"]: "length",

        6: a3,

        65537: a3,

        h: a3,

    };
FuzzerInjectionPoint(12);
    return v7;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const v8 = f2();
FuzzerInjectionPoint(15);
const v9 = f2(v8);
FuzzerInjectionPoint(16);
function f10(a11, a12, a13, a14) {
FuzzerInjectionPoint(17);
    return { ...v8, __proto__: v9, 3050677988: a11 };
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f10(v9, v9, "length", "length");
FuzzerInjectionPoint(20);
f10();