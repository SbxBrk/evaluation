
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = {

    [0.49506426010344096](a2, a3) {
FuzzerInjectionPoint(3);
    },

};
FuzzerInjectionPoint(5);
const v6 = new BigInt64Array();
FuzzerInjectionPoint(6);
v6.__proto__ = v4;
FuzzerInjectionPoint(7);
for (const v7 in v6) {
FuzzerInjectionPoint(8);
}