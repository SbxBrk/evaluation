
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const t2 = C0.constructor;
FuzzerInjectionPoint(4);
const t3 = t2();
FuzzerInjectionPoint(5);
const v3 = new t3(C0);
FuzzerInjectionPoint(6);
v3.d = v3;
FuzzerInjectionPoint(7);
try { JSON.stringify(v3); } catch (e) {}