
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new WeakMap();
FuzzerInjectionPoint(2);
class C7 {

}
FuzzerInjectionPoint(4);
const v8 = C7.call;
FuzzerInjectionPoint(5);
let v9;
FuzzerInjectionPoint(6);
try { v9 = new v8(); } catch (e) {}
FuzzerInjectionPoint(7);
v9 ?? v9;
FuzzerInjectionPoint(8);
let v15 = -593004773n ^ -593004773n;
FuzzerInjectionPoint(9);
v15--;
FuzzerInjectionPoint(10);
function f18() {
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
if ("f") {
FuzzerInjectionPoint(13);
    const t12 = f18.constructor;

    new t12();

}
FuzzerInjectionPoint(16);
function f23() {
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
function f24(a25, a26) {
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
function F27() {
FuzzerInjectionPoint(21);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(22);
}