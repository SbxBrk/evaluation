
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
class C1 {

}
FuzzerInjectionPoint(5);
const v2 = C1.__proto__;
FuzzerInjectionPoint(6);
v2.prepareStackTrace = C0;
FuzzerInjectionPoint(7);
for (let i5 = 0, i6 = 4; i6; --i6) {
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
function f12(a13, a14, a15) {
FuzzerInjectionPoint(10);
    const v17 = Array.fromAsync(C1, v2, a15, a15);
FuzzerInjectionPoint(11);
    v17.constructor = f12;
FuzzerInjectionPoint(12);
    v17.finally();
FuzzerInjectionPoint(13);
    return C1;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
function f19(a20) {
FuzzerInjectionPoint(16);
    return a20(a20, a20);
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
Object.defineProperty(f12, Symbol.species, { value: f19 });
FuzzerInjectionPoint(19);
f12.call();