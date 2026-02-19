
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = String.fromCodePoint(65536);
FuzzerInjectionPoint(2);
for (let v5 = 0; v5 < 250; v5++) {
FuzzerInjectionPoint(3);
    Math[-1199707794 + v5] = v5;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v7 = { f: Math };
FuzzerInjectionPoint(6);
v7.toJSON = v2;
FuzzerInjectionPoint(7);
const v9 = JSON.stringify(v7);
FuzzerInjectionPoint(8);
const v10 = [-1.0];
FuzzerInjectionPoint(9);
Array.fromAsync().then(v10, Array);
FuzzerInjectionPoint(10);
JSON.parse(v9);
FuzzerInjectionPoint(11);