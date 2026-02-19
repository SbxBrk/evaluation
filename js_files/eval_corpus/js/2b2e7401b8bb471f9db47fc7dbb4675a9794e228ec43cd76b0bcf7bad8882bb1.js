
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
for (let i3 = 0, i4 = 10; i4; --i4) {
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
function f12() {
FuzzerInjectionPoint(6);
    return C0();
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
Object.defineProperty(Int32Array, "maximumFractionDigits", { configurable: true, enumerable: true, get: f12 });
FuzzerInjectionPoint(9);
try {
FuzzerInjectionPoint(10);
    (6).toLocaleString("number", Int32Array);
FuzzerInjectionPoint(11);
} catch(e16) {
FuzzerInjectionPoint(12);
}