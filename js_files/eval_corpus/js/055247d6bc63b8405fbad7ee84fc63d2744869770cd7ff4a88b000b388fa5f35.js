
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = {

    get a() {
FuzzerInjectionPoint(3);
        function f2(a3) {
FuzzerInjectionPoint(4);
            return a3;
FuzzerInjectionPoint(5);
        }
FuzzerInjectionPoint(6);
        arguments.valueOf = f2;
FuzzerInjectionPoint(7);
        return arguments;
FuzzerInjectionPoint(8);
    },

};
FuzzerInjectionPoint(10);
const v5 = { ...v4 };