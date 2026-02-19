
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f5(a6, a7, a8) {
FuzzerInjectionPoint(2);
    const v13 = {

        g: a8,

        f: -1,

        c: -1,

        __proto__: a6,

        b: a7,

        [a6]: -6,

        [a8](a10, a11, a12) {
FuzzerInjectionPoint(10);
        },

    };
FuzzerInjectionPoint(12);
    return v13;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const v14 = f5(-3.411894868854257, -1, -3.411894868854257);
FuzzerInjectionPoint(15);
const v15 = f5(v14);
FuzzerInjectionPoint(16);
Reflect.construct(f5, [Reflect,0.12710587166143217]);
FuzzerInjectionPoint(17);
function f19(a20, a21) {
FuzzerInjectionPoint(18);
    const v22 = { ...a21 };
FuzzerInjectionPoint(19);
    return a20;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
f19(1000, v15);
FuzzerInjectionPoint(22);
f19(1000, v14);