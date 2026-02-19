
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.h = -51253;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v3 = new F0();
FuzzerInjectionPoint(6);
const v4 = new F0();
FuzzerInjectionPoint(7);
const v5 = [v4,v3];
FuzzerInjectionPoint(8);
function F6() {
FuzzerInjectionPoint(9);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
class C8 extends F6 {

}
FuzzerInjectionPoint(13);
const v9 = new C8();
FuzzerInjectionPoint(14);
v9.toJSON = v5;
FuzzerInjectionPoint(15);
JSON.toJSON = v9;
FuzzerInjectionPoint(16);
JSON.parse(JSON.stringify(JSON));