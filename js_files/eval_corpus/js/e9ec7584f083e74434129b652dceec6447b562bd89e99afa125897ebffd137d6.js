
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-65535,-4294967297];
FuzzerInjectionPoint(2);
const v7 = {

    [64]: v1,

    get b() {
FuzzerInjectionPoint(5);
        function f3(a4) {
FuzzerInjectionPoint(6);
            return f3;
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
        this[Symbol] = f3;
FuzzerInjectionPoint(9);
        return this;
FuzzerInjectionPoint(10);
    },

    get f() {
FuzzerInjectionPoint(12);
        return this;
FuzzerInjectionPoint(13);
    },

};
FuzzerInjectionPoint(15);
({}).constructor.entries(v7);