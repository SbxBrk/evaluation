
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-0.32165504736972217,1000000000.0,-6.742308918658757e+307,-110.97179883254466,1.0,-5.0,1.0,-3.4192482922177336e+307,1000000000.0,-3.259945905649073];
FuzzerInjectionPoint(2);
const v3 = {

    get a() {
FuzzerInjectionPoint(4);
        arguments.e = v0;
FuzzerInjectionPoint(5);
        arguments.e = arguments;
FuzzerInjectionPoint(6);
        return arguments;
FuzzerInjectionPoint(7);
    },

};
FuzzerInjectionPoint(9);
const v4 = { ...v3 };