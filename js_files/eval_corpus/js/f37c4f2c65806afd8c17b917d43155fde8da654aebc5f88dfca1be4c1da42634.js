
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
class C1 {

}
FuzzerInjectionPoint(5);
const v2 = C1.__lookupSetter__;
FuzzerInjectionPoint(6);
try { new v2(); } catch (e) {}
FuzzerInjectionPoint(7);
switch (C0) {

    default:
FuzzerInjectionPoint(9);
        const v4 = [C1,C1];
FuzzerInjectionPoint(10);
        [v4,v4];
FuzzerInjectionPoint(11);
        break;
FuzzerInjectionPoint(12);
}