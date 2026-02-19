
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1(a3, a4, a5) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    class C6 {

    }
FuzzerInjectionPoint(5);
    const v8 = new Proxy(C6, Reflect);
FuzzerInjectionPoint(6);
    Object.defineProperty(v8, "h", { configurable: true, enumerable: true, value: Proxy });
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
new F1(Reflect, F1, F1);