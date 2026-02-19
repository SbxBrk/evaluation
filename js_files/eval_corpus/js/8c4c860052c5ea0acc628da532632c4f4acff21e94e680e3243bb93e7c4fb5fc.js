
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let v0 = 0; v0 < 5; v0++) {
FuzzerInjectionPoint(2);
    const v3 = new Uint32Array(64);
FuzzerInjectionPoint(3);
    function f5() {
FuzzerInjectionPoint(4);
        return v3;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    let v6 = undefined;
FuzzerInjectionPoint(7);
    [v6,f5,...BigInt64Array] = f5();
FuzzerInjectionPoint(8);
    function F8(a10, a11, a12) {
FuzzerInjectionPoint(9);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(10);
        delete BigInt64Array[9];
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    new F8();
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);