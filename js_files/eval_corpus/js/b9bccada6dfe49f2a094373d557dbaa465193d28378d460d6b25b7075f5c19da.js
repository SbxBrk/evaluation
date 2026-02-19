
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-9223372036854775808,-4];
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    return v0;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
Object.defineProperty(JSON, "toJSON", { enumerable: true, get: f2 });
FuzzerInjectionPoint(6);
JSON.parse(JSON.stringify(JSON));
FuzzerInjectionPoint(7);