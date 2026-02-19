
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = {

    get h() {
FuzzerInjectionPoint(3);
        return this;
FuzzerInjectionPoint(4);
    },

};
FuzzerInjectionPoint(6);
const v2 = { __proto__: v1 };
FuzzerInjectionPoint(7);
Object.defineProperty(v1, "h", { enumerable: true, value: 2147483647 });