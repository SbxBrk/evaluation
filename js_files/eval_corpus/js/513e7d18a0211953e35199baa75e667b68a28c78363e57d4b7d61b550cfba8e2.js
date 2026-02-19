
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f4() {
FuzzerInjectionPoint(2);
    return WeakSet;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C5 extends WeakSet {

    [f4] = -43436n;

}
FuzzerInjectionPoint(7);
function F7(a9) {
FuzzerInjectionPoint(8);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
function F10(a12, a13, a14) {
FuzzerInjectionPoint(11);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(12);
    const v15 = this?.constructor;
FuzzerInjectionPoint(13);
    try { new v15(268435456, F7); } catch (e) {}
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
new F10();
FuzzerInjectionPoint(16);
new F10(268435456);
FuzzerInjectionPoint(17);
function f19() {
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
class C20 extends f19 {

}
FuzzerInjectionPoint(21);
for (const v23 of "execution") {
FuzzerInjectionPoint(22);
    gc({});
FuzzerInjectionPoint(23);
}