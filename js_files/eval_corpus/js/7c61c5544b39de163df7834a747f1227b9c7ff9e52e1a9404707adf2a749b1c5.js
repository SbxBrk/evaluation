
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Date();
FuzzerInjectionPoint(2);
function F2(a4) {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    a4.length;
FuzzerInjectionPoint(5);
    const v6 = this.constructor;
FuzzerInjectionPoint(6);
    try { new v6(Date); } catch (e) {}
FuzzerInjectionPoint(7);
    this.h = a4;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v8 = new F2(F2);
FuzzerInjectionPoint(10);
new F2(F2);
FuzzerInjectionPoint(11);
new F2(v8);
FuzzerInjectionPoint(12);
class C11 extends Date {

}
FuzzerInjectionPoint(14);
const v12 = new C11();
FuzzerInjectionPoint(15);
v12.getUTCDay();
FuzzerInjectionPoint(16);
const v15 = new constructor();
FuzzerInjectionPoint(17);
v15.write();