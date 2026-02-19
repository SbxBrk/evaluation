
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.b = 2;
FuzzerInjectionPoint(4);
    this.h = 2;
FuzzerInjectionPoint(5);
    this.d = 2;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v3 = new F0();
FuzzerInjectionPoint(8);
let v4 = new F0();
FuzzerInjectionPoint(9);
let b = v4;
FuzzerInjectionPoint(10);
v4 = v3;
FuzzerInjectionPoint(11);
F0 * b;
FuzzerInjectionPoint(12);
try { gc(); } catch (e) {}
FuzzerInjectionPoint(13);
gc();
FuzzerInjectionPoint(14);
new F0();
FuzzerInjectionPoint(15);
"ceil" == "ceil";
FuzzerInjectionPoint(16);
function f15() {
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);