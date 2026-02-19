
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let v2 = 0; v2 < 250; v2++) {
FuzzerInjectionPoint(2);
    Math[4294967297 + v2] = v2;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v4 = [-1.0];
FuzzerInjectionPoint(5);
const v6 = Array.fromAsync(4294967297, Array);
FuzzerInjectionPoint(6);
const v9 = String.fromCodePoint(65536);
FuzzerInjectionPoint(7);
const v10 = { f: Math };
FuzzerInjectionPoint(8);
v10.toJSON = v9;
FuzzerInjectionPoint(9);
const v12 = JSON.stringify(v10);
FuzzerInjectionPoint(10);
const v13 = [-1.0];
FuzzerInjectionPoint(11);
Array.fromAsync().then(v13, Array);
FuzzerInjectionPoint(12);
JSON.parse(v12);
FuzzerInjectionPoint(13);
v6.then(v4, Array);
FuzzerInjectionPoint(14);