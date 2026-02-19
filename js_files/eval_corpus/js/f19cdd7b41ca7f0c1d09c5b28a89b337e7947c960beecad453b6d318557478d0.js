
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-1000.0,-2.220446049250313e-16,0.6887866808183691,-1000000000000.0,-1000000000000.0];
FuzzerInjectionPoint(2);
const v3 = {

    1073741823: 512,

    ...v0,

    get f() {
FuzzerInjectionPoint(6);
        return this;
FuzzerInjectionPoint(7);
    },

};