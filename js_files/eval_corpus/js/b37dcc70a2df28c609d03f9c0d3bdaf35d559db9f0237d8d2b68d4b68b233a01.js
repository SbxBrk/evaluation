
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
/i(x)(x)(x)(x)(x)(x)(x)(x)(x)(x)\11/dsgi;
FuzzerInjectionPoint(4);
function F3(a5, a6) {
FuzzerInjectionPoint(5);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
    const v7 = this.constructor;
FuzzerInjectionPoint(7);
    try { new v7(this, this); } catch (e) {}
FuzzerInjectionPoint(8);
    this.g = a5;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
new F3();
FuzzerInjectionPoint(11);
new F3(24752);
FuzzerInjectionPoint(12);
let [] = [-32256,36552,-268435456];