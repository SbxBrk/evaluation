
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v2 = new BigUint64Array();
FuzzerInjectionPoint(3);
    function f3(a4) {
FuzzerInjectionPoint(4);
        const v9 = new ArrayBuffer(257, { maxByteLength: 3556 });
FuzzerInjectionPoint(5);
        const v10 = new BigUint64Array(v9);
FuzzerInjectionPoint(6);
        return v10;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    f3[Symbol.species] = f3;
FuzzerInjectionPoint(9);
    v2.constructor = f3;
FuzzerInjectionPoint(10);
    v2.filter(f0);
FuzzerInjectionPoint(11);
    return f0;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);