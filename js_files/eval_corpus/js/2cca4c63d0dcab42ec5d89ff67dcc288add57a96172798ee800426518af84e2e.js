
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    return { 268435456: v0 };
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v3 = f1();
FuzzerInjectionPoint(6);
function F4(a6, a7) {
FuzzerInjectionPoint(7);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(8);
    const v8 = this.constructor;
FuzzerInjectionPoint(9);
    try { new v8(a7, a6); } catch (e) {}
FuzzerInjectionPoint(10);
    a6[268435456];
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
new F4(v3, f1);
FuzzerInjectionPoint(13);
new F4(f1, f1);
FuzzerInjectionPoint(14);
const v14 = Int16Array.prototype;
FuzzerInjectionPoint(15);
try { v14.reverse(); } catch (e) {}
FuzzerInjectionPoint(16);