
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int8Array(6);
FuzzerInjectionPoint(2);
for (let v3 = 0; v3 < 32; v3++) {
FuzzerInjectionPoint(3);
    v2["p" + v3] = v3;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v6 = {};
FuzzerInjectionPoint(6);
v6.toJSON = v2;
FuzzerInjectionPoint(7);
JSON.parse(JSON.stringify(v6));
FuzzerInjectionPoint(8);