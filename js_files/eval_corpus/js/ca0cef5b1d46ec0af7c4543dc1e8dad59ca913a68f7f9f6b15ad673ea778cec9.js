
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-9007199254740991];
FuzzerInjectionPoint(2);
const v2 = [4294967295];
FuzzerInjectionPoint(3);
class C3 {

    c = v1;

    [v2] = 4.0;

}
FuzzerInjectionPoint(7);
const v4 = new C3();
FuzzerInjectionPoint(8);
class C6 extends v4.constructor {

}
FuzzerInjectionPoint(10);
const v7 = new C6();
FuzzerInjectionPoint(11);
JSON.toJSON = v7;
FuzzerInjectionPoint(12);
JSON.parse(JSON.stringify(JSON));