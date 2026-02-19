
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v10 = {

    p(a3, a4) {
FuzzerInjectionPoint(3);
        const v5 = [-828.3604167422986,2.0,0.8536786084875987,0.666966023813319];
FuzzerInjectionPoint(4);
        v5[7] = 1;
FuzzerInjectionPoint(5);
        Object.seal(v5);
FuzzerInjectionPoint(6);
        v5["indexOf"](2147483647, "indexOf");
FuzzerInjectionPoint(7);
        return v5;
FuzzerInjectionPoint(8);
    },

};
FuzzerInjectionPoint(10);
v10.p();