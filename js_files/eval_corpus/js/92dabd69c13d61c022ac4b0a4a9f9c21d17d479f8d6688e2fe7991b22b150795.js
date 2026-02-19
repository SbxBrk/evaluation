
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v4 = {

        get d() {
FuzzerInjectionPoint(4);
            return -2.820437622608889;
FuzzerInjectionPoint(5);
        },

        [14582]: -2.820437622608889,

    };
FuzzerInjectionPoint(8);
    return v4;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v5 = f0();
FuzzerInjectionPoint(11);
const v6 = f0();
FuzzerInjectionPoint(12);
v5.constructor.preventExtensions(v6);