
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v12 = {

    p(a2, a3) {
FuzzerInjectionPoint(3);
        const v4 = [-828.3604167422986,2.0,0.8536786084875987,0.666966023813319];
FuzzerInjectionPoint(4);
        v4[7] = 1205;
FuzzerInjectionPoint(5);
        const v7 = -10 - -10;
FuzzerInjectionPoint(6);
        const v8 = v7 / v7;
FuzzerInjectionPoint(7);
        Object.seal(v4);
FuzzerInjectionPoint(8);
        v4["indexOf"](v8, "indexOf");
FuzzerInjectionPoint(9);
        return v8;
FuzzerInjectionPoint(10);
    },

};
FuzzerInjectionPoint(12);
v12.p(v12, 1205, 1205);