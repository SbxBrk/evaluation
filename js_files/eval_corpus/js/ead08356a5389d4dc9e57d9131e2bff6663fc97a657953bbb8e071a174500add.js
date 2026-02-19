
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v1 = [f0];
FuzzerInjectionPoint(5);
new Uint8ClampedArray(821915015);
FuzzerInjectionPoint(6);
JSON.parse(JSON.stringify(v1));
FuzzerInjectionPoint(7);