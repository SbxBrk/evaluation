
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let v2 = 0; v2 < 250; v2++) {
FuzzerInjectionPoint(2);
    Math[-1199707794 + v2] = v2;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v6 = JSON.stringify({ f: Math });
FuzzerInjectionPoint(5);
const v7 = [-1.0];
FuzzerInjectionPoint(6);
Array.fromAsync().then(v7, Array);
FuzzerInjectionPoint(7);
JSON.parse(v6);
FuzzerInjectionPoint(8);