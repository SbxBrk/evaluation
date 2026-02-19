
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
[];
FuzzerInjectionPoint(2);
let v1 = "1283651769";
FuzzerInjectionPoint(3);
class C2 {

    get f() {
FuzzerInjectionPoint(5);
        v1 /= this;
FuzzerInjectionPoint(6);
        delete this[6];
FuzzerInjectionPoint(7);
    }

}
FuzzerInjectionPoint(9);
const v5 = new C2();
FuzzerInjectionPoint(10);
function F6(a8, a9, a10) {
FuzzerInjectionPoint(11);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(12);
    const v11 = this.constructor;
FuzzerInjectionPoint(13);
    try { new v11(a10, C2, a10); } catch (e) {}
FuzzerInjectionPoint(14);
    a10.f;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
new F6(C2, C2, v5);