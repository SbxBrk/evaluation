
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C7 {

    b;

}
FuzzerInjectionPoint(4);
C7.constructor;
FuzzerInjectionPoint(5);
new C7();
FuzzerInjectionPoint(6);
[65536,-14,-8,255,-13586];
FuzzerInjectionPoint(7);
class C11 {

}
FuzzerInjectionPoint(9);
function F12(a14) {
FuzzerInjectionPoint(10);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(11);
    const v15 = this.constructor;
FuzzerInjectionPoint(12);
    v15.length;
FuzzerInjectionPoint(13);
    try { new v15(); } catch (e) {}
FuzzerInjectionPoint(14);
    a14 >= a14;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
new F12();
FuzzerInjectionPoint(17);
new F12();
FuzzerInjectionPoint(18);
new F12();
FuzzerInjectionPoint(19);
class C25 {

}
FuzzerInjectionPoint(21);
new Uint8Array(268435439);