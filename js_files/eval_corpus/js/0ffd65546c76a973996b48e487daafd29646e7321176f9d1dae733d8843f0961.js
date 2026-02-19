
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 extends Array {

    2 = 10;

    [10] = Array;

}
FuzzerInjectionPoint(5);
const v3 = new C2();
FuzzerInjectionPoint(6);
const v4 = new C2();
FuzzerInjectionPoint(7);
class C5 extends C2 {

}
FuzzerInjectionPoint(9);
new C5(v4, C2);
FuzzerInjectionPoint(10);
new C5(v3, 10);