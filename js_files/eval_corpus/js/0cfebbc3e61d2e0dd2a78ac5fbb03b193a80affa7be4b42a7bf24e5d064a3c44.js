
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
class C1 {

    c = v0;

    a = v0;

}
FuzzerInjectionPoint(6);
const v2 = new C1();
FuzzerInjectionPoint(7);
const v6 = JSON.stringify(v2, 16, 16)[36];
FuzzerInjectionPoint(8);
try { JSON.parse(v6); } catch (e) {}