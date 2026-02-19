
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = {

    o(a1, a2) {
FuzzerInjectionPoint(3);
        let [] = a1;
FuzzerInjectionPoint(4);
        return a2;
FuzzerInjectionPoint(5);
    },

};
FuzzerInjectionPoint(7);
try {
FuzzerInjectionPoint(8);
    v3.o();
FuzzerInjectionPoint(9);
} catch(e5) {
FuzzerInjectionPoint(10);
}