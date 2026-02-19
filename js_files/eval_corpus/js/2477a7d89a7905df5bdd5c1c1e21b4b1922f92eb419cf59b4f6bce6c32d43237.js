
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F5(a7, a8, a9, a10) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    const v11 = this.constructor;
FuzzerInjectionPoint(4);
    try { new v11(F5, a8, a8, a10); } catch (e) {}
FuzzerInjectionPoint(5);
    a8 >> a8;
FuzzerInjectionPoint(6);
    -45142 == a9;
FuzzerInjectionPoint(7);
    this.g = a9;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
function f15(a16) {
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
class C17 extends f15 {

}
FuzzerInjectionPoint(13);
new F5("f", 536870888, "bigint", "undefined");
FuzzerInjectionPoint(14);
new F5("bigint", -45142, "undefined", "undefined");