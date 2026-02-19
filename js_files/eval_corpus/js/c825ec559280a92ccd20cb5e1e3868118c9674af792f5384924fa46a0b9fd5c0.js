
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float64Array(127);
FuzzerInjectionPoint(2);
new Int8Array(v2);
FuzzerInjectionPoint(3);
const v7 = {

    get a() {

        arguments.e = arguments;
FuzzerInjectionPoint(6);
        return arguments;
FuzzerInjectionPoint(7);
    },

};
FuzzerInjectionPoint(9);
const v8 = { ...v7 };