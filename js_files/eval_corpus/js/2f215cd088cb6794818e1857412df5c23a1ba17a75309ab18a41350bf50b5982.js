
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
58438 === 58438;
FuzzerInjectionPoint(2);
class C4 {

}
FuzzerInjectionPoint(4);
C4.name = C4;
FuzzerInjectionPoint(5);
class C7 {

}
FuzzerInjectionPoint(7);
function F9(a11) {
FuzzerInjectionPoint(8);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(9);
    [-9007199254740992,-46248,-1896482523,-50735,2147483649,-13,1414551380];
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const t10 = "4";
FuzzerInjectionPoint(12);
t10.prototype = F9;
FuzzerInjectionPoint(13);
class C13 extends C7 {

    static ["d"];

}
FuzzerInjectionPoint(16);
function f14(a15, a16) {
FuzzerInjectionPoint(17);
    const v17 = { ...a15, e: C13 };
FuzzerInjectionPoint(18);
    const t17 = v17.e;
FuzzerInjectionPoint(19);
    new t17();
FuzzerInjectionPoint(20);
    const v20 = v17.e;
FuzzerInjectionPoint(21);
    try { v20(); } catch (e) {}
FuzzerInjectionPoint(22);
}
FuzzerInjectionPoint(23);
f14(C13);
FuzzerInjectionPoint(24);
f14();
FuzzerInjectionPoint(25);
%OptimizeMaglevOnNextCall(f14);
FuzzerInjectionPoint(26);
f14();