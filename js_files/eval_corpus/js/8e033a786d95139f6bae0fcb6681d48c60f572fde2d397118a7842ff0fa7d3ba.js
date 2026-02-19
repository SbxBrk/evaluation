
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v1 = {};
FuzzerInjectionPoint(3);
    this.__proto__ = v1;
FuzzerInjectionPoint(4);
    return v1;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v3 = f0();
FuzzerInjectionPoint(7);
f0();
FuzzerInjectionPoint(8);
v3.length = 4;
FuzzerInjectionPoint(9);