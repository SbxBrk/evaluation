
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let v1 = 0; v1 < 5; v1++) {
FuzzerInjectionPoint(2);
    JSON[v1] = v1;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v4 = JSON.stringify(JSON, "undefined", "boolean");
FuzzerInjectionPoint(5);
try { JSON.parse(v4); } catch (e) {}
FuzzerInjectionPoint(6);