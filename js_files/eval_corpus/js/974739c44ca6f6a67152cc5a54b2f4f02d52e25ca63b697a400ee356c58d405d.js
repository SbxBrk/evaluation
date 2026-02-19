
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v9 = {

    p(a2, a3) {
FuzzerInjectionPoint(3);
        const v4 = [-828.3604167422986,2.0,0.8536786084875987,0.666966023813319];
FuzzerInjectionPoint(4);
        v4[7] = 1;
FuzzerInjectionPoint(5);
        const v6 = Object.seal(v4);
FuzzerInjectionPoint(6);
        v6[7] = v6;
FuzzerInjectionPoint(7);
        v4["indexOf"](v4, "indexOf");
FuzzerInjectionPoint(8);
        return v4;
FuzzerInjectionPoint(9);
    },

};
FuzzerInjectionPoint(11);
v9.p(1, v9);