
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v8 = {

    p(a1, a2) {
FuzzerInjectionPoint(3);
        const v4 = !-1.8798893118907856;
FuzzerInjectionPoint(4);
        const v5 = [Infinity,2.7332483312086726,8.368747529709364e+307];
FuzzerInjectionPoint(5);
        v5[256] = v4;
FuzzerInjectionPoint(6);
        for (let v6 = 0; v6 < 5; v6++) {
FuzzerInjectionPoint(7);
            delete v5[v6];
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
        return v4;
FuzzerInjectionPoint(10);
    },

};
FuzzerInjectionPoint(12);
v8["p"]();