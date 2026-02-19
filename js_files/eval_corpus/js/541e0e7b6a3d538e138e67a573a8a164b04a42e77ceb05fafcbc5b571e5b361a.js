
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Date.toJSON = Date;
FuzzerInjectionPoint(2);
class C1 {

    c = Date;

}
FuzzerInjectionPoint(5);
const v2 = new C1();
FuzzerInjectionPoint(6);
const v6 = JSON.stringify(v2, 16, 16)[36];
FuzzerInjectionPoint(7);
try { JSON.parse(v6); } catch (e) {}