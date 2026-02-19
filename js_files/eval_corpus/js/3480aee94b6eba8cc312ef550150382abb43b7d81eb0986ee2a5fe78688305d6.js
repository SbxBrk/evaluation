
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [449.38450831539944,-1000000000.0,59.53626402819964,3.0,-1e-15,209053.91153648333];
FuzzerInjectionPoint(2);
const v4 = v2.splice();
FuzzerInjectionPoint(3);
const v11 = {

    toString(a6, a7, a8, a9) {
FuzzerInjectionPoint(5);
        a8.concat(-663532.7850352083);
FuzzerInjectionPoint(6);
        return v2;
FuzzerInjectionPoint(7);
    },

};
FuzzerInjectionPoint(9);
v11.toString(-268435456, 1624, v4);