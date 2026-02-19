
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint8Array(172);
FuzzerInjectionPoint(2);
function f3(a4) {
FuzzerInjectionPoint(3);
    return a4;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v5 = {};
FuzzerInjectionPoint(6);
v5.toJSON = v2;
FuzzerInjectionPoint(7);
JSON.parse(JSON.stringify(v5), f3);
FuzzerInjectionPoint(8);