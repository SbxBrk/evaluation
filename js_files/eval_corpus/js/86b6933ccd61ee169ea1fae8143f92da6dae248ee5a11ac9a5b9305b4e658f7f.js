
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
([5.0,4.0]).fill(454);
FuzzerInjectionPoint(2);
const v5 = new Uint32Array(3127);
FuzzerInjectionPoint(3);
function f6() {
FuzzerInjectionPoint(4);
    return v5;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f6.prototype.constructor().lastIndexOf();
FuzzerInjectionPoint(7);