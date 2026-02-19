
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 extends Array {

}
FuzzerInjectionPoint(3);
function f2(a3) {
FuzzerInjectionPoint(4);
    return C1;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
function f4(a5) {
FuzzerInjectionPoint(7);
    return C1;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
Object.defineProperty(f4, 0, { configurable: true, enumerable: true, get: C1, set: f2 });
FuzzerInjectionPoint(10);
try { new Uint32Array(f4); } catch (e) {}