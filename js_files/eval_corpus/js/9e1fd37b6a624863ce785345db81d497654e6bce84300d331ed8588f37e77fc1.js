
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(2);
    const v1 = new ArrayBuffer(ArrayBuffer, ArrayBuffer);
FuzzerInjectionPoint(3);
    function f2() {
FuzzerInjectionPoint(4);
        function f3(a4, a5) {
FuzzerInjectionPoint(5);
            return a4;
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
        return f3;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    Object.defineProperty(v1, "constructor", { configurable: true, enumerable: true, get: f2 });
FuzzerInjectionPoint(10);
    v1.slice();
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);