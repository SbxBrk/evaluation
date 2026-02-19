
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-26408];
FuzzerInjectionPoint(2);
const v2 = {

    get e() {
FuzzerInjectionPoint(4);
        return v0;
FuzzerInjectionPoint(5);
    },

};
FuzzerInjectionPoint(7);
JSON.parse(JSON.stringify(v2));