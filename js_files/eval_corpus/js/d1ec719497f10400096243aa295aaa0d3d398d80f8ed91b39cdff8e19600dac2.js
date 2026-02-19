
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v8 = {

    p(a1, a2) {
FuzzerInjectionPoint(3);
        function f3() {
FuzzerInjectionPoint(4);
            ({}).constructor.keys(this);
FuzzerInjectionPoint(5);
            return this;
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
        return f3();
FuzzerInjectionPoint(8);
    },

};
FuzzerInjectionPoint(10);
v8["p"]();