
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 extends WeakMap {

}
FuzzerInjectionPoint(3);
C1.source = WeakMap;
FuzzerInjectionPoint(4);
with (C1) {
FuzzerInjectionPoint(5);
    function f3() {
FuzzerInjectionPoint(6);
        return source;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    Object.defineProperty(source, Symbol.unscopables, { configurable: true, enumerable: true, get: f3 });
FuzzerInjectionPoint(9);
    try { source(); } catch (e) {}
FuzzerInjectionPoint(10);
}