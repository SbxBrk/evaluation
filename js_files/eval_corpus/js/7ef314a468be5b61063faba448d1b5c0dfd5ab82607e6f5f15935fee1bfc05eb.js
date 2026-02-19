
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = {

    get f() {
FuzzerInjectionPoint(3);
        const v3 = JSON.stringify;
FuzzerInjectionPoint(4);
        return v3(undefined, v3);
FuzzerInjectionPoint(5);
    },

};
FuzzerInjectionPoint(7);
v5.f;