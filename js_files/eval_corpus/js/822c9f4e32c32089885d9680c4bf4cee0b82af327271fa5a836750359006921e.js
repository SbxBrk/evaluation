
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    [-4294967296];

}
FuzzerInjectionPoint(4);
const v2 = new C1();
FuzzerInjectionPoint(5);
const t4 = v2.constructor;
FuzzerInjectionPoint(6);
const v4 = new t4(v2, C1, C1, C1, v2);
FuzzerInjectionPoint(7);
v4.__lookupGetter__(-4294967296);