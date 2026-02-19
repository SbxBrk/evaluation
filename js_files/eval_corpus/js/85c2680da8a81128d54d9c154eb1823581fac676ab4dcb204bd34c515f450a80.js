
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return { [14582]: -2.820437622608889 };
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v4 = f0();
FuzzerInjectionPoint(5);
const v5 = f0();
FuzzerInjectionPoint(6);
const v6 = v4.constructor;
FuzzerInjectionPoint(7);
v6.preventExtensions(v5);
FuzzerInjectionPoint(8);
v6.freeze(v5);
FuzzerInjectionPoint(9);