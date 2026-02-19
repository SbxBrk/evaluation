
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = {

    p(a1, a2) {
FuzzerInjectionPoint(3);
        const v3 = this.toString();
FuzzerInjectionPoint(4);
        Object.defineProperty(this, "d", { enumerable: true, value: v3.blink() });
FuzzerInjectionPoint(5);
        return v3;
FuzzerInjectionPoint(6);
    },

};
FuzzerInjectionPoint(8);
v5.p(v5, v5);
FuzzerInjectionPoint(9);
v5["p"]();