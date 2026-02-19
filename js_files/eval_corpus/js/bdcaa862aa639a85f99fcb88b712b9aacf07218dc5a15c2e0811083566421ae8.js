
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [406340282,-11,256];
FuzzerInjectionPoint(2);
const v3 = {

    get f() {
FuzzerInjectionPoint(4);
        return delete v0[2];
FuzzerInjectionPoint(5);
    },

};
FuzzerInjectionPoint(7);
v3.f;