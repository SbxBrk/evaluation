
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    const v4 = this.constructor;
FuzzerInjectionPoint(4);
    try { new v4(); } catch (e) {}
FuzzerInjectionPoint(5);
    this.e = a2;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
new F0();
FuzzerInjectionPoint(8);
class C7 extends F0 {

}
FuzzerInjectionPoint(10);
C7.length;
FuzzerInjectionPoint(11);
new C7();
FuzzerInjectionPoint(12);
[-1.6569100294004997];
FuzzerInjectionPoint(13);
/8/mds;
FuzzerInjectionPoint(14);
128 % 128;