
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v2 = {

        get d() {
FuzzerInjectionPoint(4);
            return this;
FuzzerInjectionPoint(5);
        },

    };
FuzzerInjectionPoint(7);
    delete v2.d;
FuzzerInjectionPoint(8);
    return v2;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v4 = f0();
FuzzerInjectionPoint(11);
const v5 = f0();
FuzzerInjectionPoint(12);
v4.constructor.freeze(v5);