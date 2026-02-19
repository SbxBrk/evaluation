
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    [-1] = undefined;

    static b;

}
FuzzerInjectionPoint(5);
const v2 = new C1();
FuzzerInjectionPoint(6);
const v4 = ["number","number","number",C1,v2];
FuzzerInjectionPoint(7);
function F5(a7, a8, a9) {
FuzzerInjectionPoint(8);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v10 = F5.constructor;
FuzzerInjectionPoint(11);
try { v10(v4); } catch (e) {}
FuzzerInjectionPoint(12);
function f12() {
FuzzerInjectionPoint(13);
    for (const v13 in F5) {
FuzzerInjectionPoint(14);
        F5[v13];
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    return v2;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
f12();
FuzzerInjectionPoint(19);
f12();
FuzzerInjectionPoint(20);
%OptimizeMaglevOnNextCall(f12);
FuzzerInjectionPoint(21);
f12();