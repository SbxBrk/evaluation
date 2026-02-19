
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v6 = {

    [-1024]: undefined,

    [undefined](a4, a5) {
FuzzerInjectionPoint(4);
    },

};
FuzzerInjectionPoint(6);
v6.b = v6;
FuzzerInjectionPoint(7);
function f7(a8, a9) {
FuzzerInjectionPoint(8);
    const v10 = { ...v6, __proto__: a9 };
FuzzerInjectionPoint(9);
    return v6;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f7(10, v6);
FuzzerInjectionPoint(12);
f7();