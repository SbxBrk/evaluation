
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3, a4) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    function f5() {
FuzzerInjectionPoint(4);
        return this;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    function f6(a7) {
FuzzerInjectionPoint(7);
        for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(8);
            const v8 = /\11/msgiy;
FuzzerInjectionPoint(9);
            Object.defineProperty(v8, "v17", { writable: true, configurable: true, enumerable: true, value: {} });
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
        return a7;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    Object.defineProperty(this, "a", { configurable: true, enumerable: true, get: f5, set: f6 });
FuzzerInjectionPoint(14);
    this.a = a2;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
new F0(F0, F0, F0);
FuzzerInjectionPoint(17);