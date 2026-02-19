
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-21603.41681207728,0.0,1.0,-4.0,-3.1704553645229616,-2.220446049250313e-16,8.539133097682312e+307,-460.6081428209417];
FuzzerInjectionPoint(2);
const v4 = {

    [v0]: undefined,

    get f() {
FuzzerInjectionPoint(5);
        return v0;
FuzzerInjectionPoint(6);
    },

    get f() {
FuzzerInjectionPoint(8);
        return this;
FuzzerInjectionPoint(9);
    },

};