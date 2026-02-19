
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = "268435439";
FuzzerInjectionPoint(2);
const v1 = v0--;
FuzzerInjectionPoint(3);
const v2 = v0.constructor;
FuzzerInjectionPoint(4);
const v3 = new v2(v1, v2);
FuzzerInjectionPoint(5);
v3.toString();
FuzzerInjectionPoint(6);
function f5() {
FuzzerInjectionPoint(7);
    return v0;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
function f6(a7) {
FuzzerInjectionPoint(10);
    return a7;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
Object.defineProperty(v3, "valueOf", { get: f5, set: f6 });
FuzzerInjectionPoint(13);
JSON.stringify(v3);
FuzzerInjectionPoint(14);