
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = "268435439";
FuzzerInjectionPoint(2);
const v1 = v0--;
FuzzerInjectionPoint(3);
const v2 = v0.constructor;
FuzzerInjectionPoint(4);
const v3 = new v2(v0, v2, v0, v0);
FuzzerInjectionPoint(5);
function f4(a5) {
FuzzerInjectionPoint(6);
    return v1;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
v3.valueOf = f4;
FuzzerInjectionPoint(9);
JSON.stringify(v3);
FuzzerInjectionPoint(10);