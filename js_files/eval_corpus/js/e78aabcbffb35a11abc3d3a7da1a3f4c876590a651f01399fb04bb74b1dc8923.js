
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 {

}
FuzzerInjectionPoint(3);
function f3(a4, a5) {
FuzzerInjectionPoint(4);
    return 3;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
function f6(a7) {
FuzzerInjectionPoint(7);
    return f6;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
Object.defineProperty(f3, 0, { configurable: true, get: C2, set: f6 });
FuzzerInjectionPoint(10);
function f9() {
FuzzerInjectionPoint(11);
    return Int8Array;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
const v10 = JSON.parse(3, f9);
FuzzerInjectionPoint(14);
try { new v10(f3); } catch (e) {}