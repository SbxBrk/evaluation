
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v8 = {

    m(a2, a3) {
FuzzerInjectionPoint(3);
        let v5 = 1;
FuzzerInjectionPoint(4);
        v5--;
FuzzerInjectionPoint(5);
        Math.atan2(-9007199254740992, v5);
FuzzerInjectionPoint(6);
        return -9007199254740992;
FuzzerInjectionPoint(7);
    },

};
FuzzerInjectionPoint(9);
v8.m();