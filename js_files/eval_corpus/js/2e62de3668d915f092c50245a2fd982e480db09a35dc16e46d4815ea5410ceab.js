
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = {

    p(a2, a3) {
FuzzerInjectionPoint(3);
        Object.defineProperty(this, "d", { enumerable: true, value: -2147483647n });
FuzzerInjectionPoint(4);
        return -2147483647n;
FuzzerInjectionPoint(5);
    },

};
FuzzerInjectionPoint(7);
v4.p(v4);
FuzzerInjectionPoint(8);
v4["p"]();