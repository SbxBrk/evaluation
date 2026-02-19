
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
const v7 = {

    [536870912n]: C1,

    toString(a3, a4, a5, a6) {
FuzzerInjectionPoint(6);
        return a5;
FuzzerInjectionPoint(7);
    },

};
FuzzerInjectionPoint(9);
gc();
FuzzerInjectionPoint(10);
for (const v10 in v7) {
FuzzerInjectionPoint(11);
}