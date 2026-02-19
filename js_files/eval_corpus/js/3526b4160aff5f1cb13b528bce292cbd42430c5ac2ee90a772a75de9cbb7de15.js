
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v8 = {

    m(a1, a2) {
FuzzerInjectionPoint(3);
        try { this.m(); } catch (e) {}
FuzzerInjectionPoint(4);
        function f4() {
FuzzerInjectionPoint(5);
            return constructor(constructor, a2, a2);
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
        f4();
FuzzerInjectionPoint(8);
        %OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(9);
        return this;
FuzzerInjectionPoint(10);
    },

};
FuzzerInjectionPoint(12);
v8.m();