
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(2);
    let v1 = 809;
FuzzerInjectionPoint(3);
    const v2 = v1--;
FuzzerInjectionPoint(4);
    const v4 = new Uint8Array();
FuzzerInjectionPoint(5);
    function f5(a6) {
FuzzerInjectionPoint(6);
        const v7 = v4[v1];
FuzzerInjectionPoint(7);
        try { v7(); } catch (e) {}
FuzzerInjectionPoint(8);
        const t7 = this.BigInt64Array;
FuzzerInjectionPoint(9);
        new t7(0.9465582471935173, 0.9465582471935173, v1);
FuzzerInjectionPoint(10);
        function f12() {
FuzzerInjectionPoint(11);
            return v2;
FuzzerInjectionPoint(12);
        }
FuzzerInjectionPoint(13);
        function f13(a14) {
FuzzerInjectionPoint(14);
            return a14;
FuzzerInjectionPoint(15);
        }
FuzzerInjectionPoint(16);
        Object.defineProperty(this, 10, { configurable: true, enumerable: true, get: f12, set: f13 });
FuzzerInjectionPoint(17);
        return a6;
FuzzerInjectionPoint(18);
    }
FuzzerInjectionPoint(19);
    f5();
FuzzerInjectionPoint(20);
    f5();
FuzzerInjectionPoint(21);
    %OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(22);
    f5(Uint8Array);
FuzzerInjectionPoint(23);
}
FuzzerInjectionPoint(24);