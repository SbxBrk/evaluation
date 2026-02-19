
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function F2(a4, a5) {
FuzzerInjectionPoint(4);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
    this.e = a4;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v6 = new F2(Date);
FuzzerInjectionPoint(8);
const t7 = v6.e;
FuzzerInjectionPoint(9);
const v8 = new t7(C0);
FuzzerInjectionPoint(10);
v8.getFullYear();