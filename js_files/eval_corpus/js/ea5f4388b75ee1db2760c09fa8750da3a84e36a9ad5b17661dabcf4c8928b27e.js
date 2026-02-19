
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F4(a6, a7, a8, a9) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.h = a8;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v10 = new F4(-1024, 536870887, -128);
FuzzerInjectionPoint(6);
const t5 = v10.constructor;
FuzzerInjectionPoint(7);
new t5(-1000000000000.0, 536870887, -1000000000000.0);
FuzzerInjectionPoint(8);
function f13(a14) {
FuzzerInjectionPoint(9);
    return v10;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
class C15 extends f13 {

    [F4];

}
FuzzerInjectionPoint(14);
new C15();