
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v8 = {

    p(a1, a2) {
FuzzerInjectionPoint(3);
        const v3 = [2.0,-0.0,-6.214535182901292e+307,1000000.0,2.2250738585072014e-308,3.0,-5.0,0.3721518418862805];
FuzzerInjectionPoint(4);
        const v5 = Object.seal(v3);
FuzzerInjectionPoint(5);
        v5[7] = v5;
FuzzerInjectionPoint(6);
        v3["indexOf"](v3, "indexOf");
FuzzerInjectionPoint(7);
        return a2;
FuzzerInjectionPoint(8);
    },

};
FuzzerInjectionPoint(10);
v8.p(v8);