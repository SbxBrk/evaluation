
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 extends Date {

}
FuzzerInjectionPoint(3);
const v2 = C1.toString(C1);
FuzzerInjectionPoint(4);
const v5 = String.fromCodePoint(65536);
FuzzerInjectionPoint(5);
const v7 = Array(v2);
FuzzerInjectionPoint(6);
v7[13546] = v2;
FuzzerInjectionPoint(7);
v7[8697] = v5;
FuzzerInjectionPoint(8);
JSON.stringify(v7);