
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v2 = [-65535,-4294967297];
FuzzerInjectionPoint(5);
const v7 = {

    [64]: v2,

    get b() {
FuzzerInjectionPoint(8);
        function f4(a5) {
FuzzerInjectionPoint(9);
            return f4;
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
        this[Symbol] = f4;
FuzzerInjectionPoint(12);
        return f4;
FuzzerInjectionPoint(13);
    },

};
FuzzerInjectionPoint(15);
v7.valueOf = f0;
FuzzerInjectionPoint(16);
({}).constructor.entries(v7);