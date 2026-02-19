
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
    Object.defineProperty(v8, "h", { writable: true, configurable: true, value: v8 });
FuzzerInjectionPoint(7);
    v8.h = v8;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
new F1();