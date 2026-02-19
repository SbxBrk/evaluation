
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = "268435439";
FuzzerInjectionPoint(2);
const v1 = v0--;
FuzzerInjectionPoint(3);
const v2 = v0.constructor;
FuzzerInjectionPoint(4);
const v3 = new v2(v2, v2, v0, v1, v2);
FuzzerInjectionPoint(5);
function f4(a5) {
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
v3.valueOf = f4.apply(v1, f4, v0, f4, v2);
FuzzerInjectionPoint(8);
JSON.stringify(v3);
FuzzerInjectionPoint(9);