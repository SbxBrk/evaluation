
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v9 = {

    p(a2, a3) {
FuzzerInjectionPoint(3);
        const v4 = [2.0,-0.0,-6.214535182901292e+307,1000000.0,2.2250738585072014e-308,3.0,-5.0,0.3721518418862805];
FuzzerInjectionPoint(4);
        Object.seal(v4);
FuzzerInjectionPoint(5);
        v4["indexOf"](-4294967297, "indexOf");
FuzzerInjectionPoint(6);
        return Object;
FuzzerInjectionPoint(7);
    },

};
FuzzerInjectionPoint(9);
v9.p(-4294967297, -4294967297, v9, v9);