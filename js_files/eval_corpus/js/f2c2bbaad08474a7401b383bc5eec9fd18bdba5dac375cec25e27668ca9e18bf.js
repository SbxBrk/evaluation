
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
class C1 extends C0 {

}
FuzzerInjectionPoint(5);
function F3(a5, a6, a7) {
FuzzerInjectionPoint(6);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(7);
    const v8 = this.constructor;
FuzzerInjectionPoint(8);
    try { new v8(a7, a5, a7); } catch (e) {}
FuzzerInjectionPoint(9);
    new a7(C0, F3);
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
new F3("f", "f", C1);
FuzzerInjectionPoint(12);
class C12 {

    #n(a14, a15) {
FuzzerInjectionPoint(14);
        eval(a15);
FuzzerInjectionPoint(15);
    }

}