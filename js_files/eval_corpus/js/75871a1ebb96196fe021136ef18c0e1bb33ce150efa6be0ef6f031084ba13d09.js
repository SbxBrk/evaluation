
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
new F0();
FuzzerInjectionPoint(5);
class C3 {

    static {
FuzzerInjectionPoint(7);
        delete F0.a;
FuzzerInjectionPoint(8);
        try {
FuzzerInjectionPoint(9);
            super.finally();
FuzzerInjectionPoint(10);
        } catch(e7) {
FuzzerInjectionPoint(11);
            e7.message = e7;
FuzzerInjectionPoint(12);
        }
FuzzerInjectionPoint(13);
    }

}
FuzzerInjectionPoint(15);
C3.name = C3;
FuzzerInjectionPoint(16);
new C3();
FuzzerInjectionPoint(17);
[];
FuzzerInjectionPoint(18);
function f10(a11, a12) {
FuzzerInjectionPoint(19);
    a11.constructor;
FuzzerInjectionPoint(20);
    a12[1] = a12;
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
f10(C3, C3);
FuzzerInjectionPoint(23);
class C17 {

}
FuzzerInjectionPoint(25);
class C18 extends C17 {

    static ["d"];

}
FuzzerInjectionPoint(28);
function f19(a20, a21) {
FuzzerInjectionPoint(29);
    const v23 = ({ ...a20, e: C18, [a20]: C17 }).e;
FuzzerInjectionPoint(30);
    try { new v23(); } catch (e) {}
FuzzerInjectionPoint(31);
}
FuzzerInjectionPoint(32);
f19();
FuzzerInjectionPoint(33);
f19(C18);
FuzzerInjectionPoint(34);
f19(C17);
FuzzerInjectionPoint(35);
%OptimizeMaglevOnNextCall(f19);
FuzzerInjectionPoint(36);
f19();