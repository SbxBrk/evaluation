
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v1 = new C0();
FuzzerInjectionPoint(4);
let v2 = "268435439";
FuzzerInjectionPoint(5);
v2--;
FuzzerInjectionPoint(6);
const t4 = v2.constructor;
FuzzerInjectionPoint(7);
const v6 = new t4("toTimeString");
FuzzerInjectionPoint(8);
JSON.stringify(C0, v1, v6);