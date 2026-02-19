
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-65535,-4294967297];
FuzzerInjectionPoint(2);
const v6 = {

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
        return 64;
FuzzerInjectionPoint(10);
    },

};
FuzzerInjectionPoint(12);
const v8 = ({}).constructor;
FuzzerInjectionPoint(13);
v8.defineProperty(v6, v6, v6);
FuzzerInjectionPoint(14);
v8.entries(v6);