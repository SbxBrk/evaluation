
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [NaN,-930049.2037976233,-2.0];
FuzzerInjectionPoint(2);
const v3 = new Float32Array(3354);
FuzzerInjectionPoint(3);
function f4() {
FuzzerInjectionPoint(4);
    return v3.sort();
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f4().set(v0);
FuzzerInjectionPoint(7);
f4();
FuzzerInjectionPoint(8);