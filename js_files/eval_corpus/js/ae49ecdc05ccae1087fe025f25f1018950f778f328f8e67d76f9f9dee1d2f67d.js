
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3, a4) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C5 {

}
FuzzerInjectionPoint(6);
function f6(a7, a8) {
FuzzerInjectionPoint(7);
    const v9 = [4096,13,1024,129,1199911847,10,-11,9];
FuzzerInjectionPoint(8);
    const v10 = {};
FuzzerInjectionPoint(9);
    v10.getOwnPropertyDescriptor = F0;
FuzzerInjectionPoint(10);
    const v12 = new Proxy(v9, v10);
FuzzerInjectionPoint(11);
    v12[4] = v12;
FuzzerInjectionPoint(12);
    return a8;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
C5.valueOf = f6;
FuzzerInjectionPoint(15);
try { C5.valueOf(); } catch (e) {}