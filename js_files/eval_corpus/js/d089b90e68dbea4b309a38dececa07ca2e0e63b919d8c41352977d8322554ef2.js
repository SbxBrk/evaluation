
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
function f2(a3, a4) {
FuzzerInjectionPoint(4);
    return C1;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
function f5(a6) {
FuzzerInjectionPoint(7);
    return Uint8ClampedArray;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
Object.defineProperty(f2, 0, { configurable: true, get: C1, set: f5 });
FuzzerInjectionPoint(10);
try { new Uint8ClampedArray(f2); } catch (e) {}