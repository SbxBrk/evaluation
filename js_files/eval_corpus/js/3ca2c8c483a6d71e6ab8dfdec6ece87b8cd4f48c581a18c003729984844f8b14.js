
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    c = "exp";

}
FuzzerInjectionPoint(4);
const v2 = new C1();
FuzzerInjectionPoint(5);
delete v2.c;
FuzzerInjectionPoint(6);
[-3.0,1.0,-199.14121431626938];
FuzzerInjectionPoint(7);
const v6 = { ...v2 };
FuzzerInjectionPoint(8);
gc();