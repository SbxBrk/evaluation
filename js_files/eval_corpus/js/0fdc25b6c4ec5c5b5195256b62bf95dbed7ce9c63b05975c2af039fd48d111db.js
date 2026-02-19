
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
class C1 {

}
FuzzerInjectionPoint(5);
const v2 = {};
FuzzerInjectionPoint(6);
function f3() {
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v5 = this.console;
FuzzerInjectionPoint(9);
v5.profileEnd();
FuzzerInjectionPoint(10);
v5.profile();
FuzzerInjectionPoint(11);
function f9(a10) {
FuzzerInjectionPoint(12);
    try { ("callee").localeCompare(this); } catch (e) {}
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
this[Symbol.toPrimitive] = f9;
FuzzerInjectionPoint(15);
const v15 = this.console;
FuzzerInjectionPoint(16);
v15.warn(v15, this);