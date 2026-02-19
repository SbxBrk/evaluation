
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Uint8Array();
FuzzerInjectionPoint(2);
class C2 {

    c = v1;

    a = v1;

}
FuzzerInjectionPoint(6);
const v3 = new C2();
FuzzerInjectionPoint(7);
const v7 = JSON.stringify(v3, 16, 16)[36];
FuzzerInjectionPoint(8);
try { JSON.parse(v7); } catch (e) {}