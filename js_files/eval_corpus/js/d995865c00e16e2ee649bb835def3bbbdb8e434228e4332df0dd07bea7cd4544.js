
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [2,13,4,-6431,16,-1053085365,64,9007199254740991];
FuzzerInjectionPoint(2);
function F2(a4, a5) {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    const v6 = this.constructor;
FuzzerInjectionPoint(5);
    try { new v6(a5); } catch (e) {}
FuzzerInjectionPoint(6);
    this.c = a5;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
new F2(v1, 4);
FuzzerInjectionPoint(9);
class C9 extends F2 {

    7;

}
FuzzerInjectionPoint(12);
new C9();