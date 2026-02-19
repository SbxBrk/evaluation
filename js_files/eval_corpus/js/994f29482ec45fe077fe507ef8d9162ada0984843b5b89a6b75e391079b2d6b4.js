
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.b = 268435456;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
class C3 extends F0 {

}
FuzzerInjectionPoint(7);
const v4 = new C3();
FuzzerInjectionPoint(8);
JSON.toJSON = v4;
FuzzerInjectionPoint(9);
function F6() {
FuzzerInjectionPoint(10);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(11);
    this.b = 1073741824;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
class C9 extends F6 {

}
FuzzerInjectionPoint(15);
const v10 = new C9();
FuzzerInjectionPoint(16);
JSON.g = v10;
FuzzerInjectionPoint(17);
JSON.parse(JSON.stringify(JSON));