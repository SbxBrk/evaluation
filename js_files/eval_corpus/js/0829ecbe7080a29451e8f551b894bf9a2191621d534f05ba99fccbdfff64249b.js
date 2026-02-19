
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
const v2 = new C1();
FuzzerInjectionPoint(4);
function F3() {
FuzzerInjectionPoint(5);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
    this.b = 268435456;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
class C6 extends F3 {

    [C1] = v2;

    3 = -630898968;

}
FuzzerInjectionPoint(12);
const v7 = new C6();
FuzzerInjectionPoint(13);
JSON.toJSON = v7;
FuzzerInjectionPoint(14);
JSON.parse(JSON.stringify(JSON));