
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
class C1 {

    c = v0;

}
FuzzerInjectionPoint(5);
const v2 = new C1();
FuzzerInjectionPoint(6);
const v4 = JSON.stringify(v2);
FuzzerInjectionPoint(7);
const v8 = constructor().Realm;
FuzzerInjectionPoint(8);
try { v8.eval(0, v4); } catch (e) {}