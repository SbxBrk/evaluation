
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(2);
    function F1(a3, a4, a5) {
FuzzerInjectionPoint(3);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
        function f6(a7) {
FuzzerInjectionPoint(5);
            return f6;
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
        Object.defineProperty(this, "c", { configurable: true, enumerable: true, set: f6 });
FuzzerInjectionPoint(8);
        this.c = Array;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    new F1(Array, F1, Array);
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);