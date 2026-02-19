
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3) {
FuzzerInjectionPoint(2);
    return { __proto__: a3, [1871785790n]: 268435439n };
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v6 = f2(f2());
FuzzerInjectionPoint(5);
const v10 = {

    set f(a8) {
FuzzerInjectionPoint(7);
        for (const v9 in v6) {
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
    },

};
FuzzerInjectionPoint(11);
v10.f = v10;