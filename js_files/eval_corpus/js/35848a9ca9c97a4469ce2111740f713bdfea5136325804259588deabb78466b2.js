
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    const v3 = {};
FuzzerInjectionPoint(4);
    function f4() {
FuzzerInjectionPoint(5);
        return F0;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    const v6 = new Proxy(BigInt64Array, v3);
FuzzerInjectionPoint(8);
    Object.defineProperty(v6, Symbol.toPrimitive, { enumerable: true, value: f4 });
FuzzerInjectionPoint(9);
    Object.entries(v6);
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
new F0();
FuzzerInjectionPoint(12);