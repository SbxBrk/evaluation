
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3(a4, a5, a6, a7) {
FuzzerInjectionPoint(2);
    const v10 = {

        h: "string",

        [a4]: "string",

        set d(a9) {
FuzzerInjectionPoint(6);
        },

    };
FuzzerInjectionPoint(8);
    return v10;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f3(268435440);
FuzzerInjectionPoint(11);
const v12 = f3(268435440);
FuzzerInjectionPoint(12);
const v13 = [-2.220446049250313e-16];
FuzzerInjectionPoint(13);
const v16 = {};
FuzzerInjectionPoint(14);
v16.f = v12;
FuzzerInjectionPoint(15);
v16.b = -1353212514n;
FuzzerInjectionPoint(16);
v16.d = 9007199254740991n;
FuzzerInjectionPoint(17);
const v17 = {};
FuzzerInjectionPoint(18);
v17.f = v12;
FuzzerInjectionPoint(19);
v17.b = -1353212514n;
FuzzerInjectionPoint(20);
v17.c = v13;