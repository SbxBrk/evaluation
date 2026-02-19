
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let i = 0; i < 25; i++) {
FuzzerInjectionPoint(2);
    function F0(a2, a3, a4) {
FuzzerInjectionPoint(3);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
        function f5(a6) {
FuzzerInjectionPoint(5);
            return F0;
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
        Object.defineProperty(this, "c", { enumerable: true, set: f5 });
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    const v7 = new F0(F0, F0, F0);
FuzzerInjectionPoint(10);
    new F0(F0, v7, F0);
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);