
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = {

    get g() {
FuzzerInjectionPoint(3);
        return this;
FuzzerInjectionPoint(4);
    },

};
FuzzerInjectionPoint(6);
const v3 = new Proxy(v1, v1);
FuzzerInjectionPoint(7);
Object.seal(v3);