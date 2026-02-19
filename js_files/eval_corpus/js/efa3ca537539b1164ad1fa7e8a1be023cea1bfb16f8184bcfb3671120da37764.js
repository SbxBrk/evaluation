
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = "valueOf";
FuzzerInjectionPoint(2);
let v2 = 6;
FuzzerInjectionPoint(3);
for (let v3 = 0; v3 < 5; v3++) {
FuzzerInjectionPoint(4);
    [v1,v2,...v3] = "-6147";
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
try { JSON.parse(v1); } catch (e) {}
FuzzerInjectionPoint(7);