
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v11 = {

    m(a1, a2) {
FuzzerInjectionPoint(3);
        const v5 = Array(122);
FuzzerInjectionPoint(4);
        v5.fill();
FuzzerInjectionPoint(5);
        JSON.stringify([3567,3567,v5]);
FuzzerInjectionPoint(6);
        return a1;
FuzzerInjectionPoint(7);
    },

};
FuzzerInjectionPoint(9);
v11.m();