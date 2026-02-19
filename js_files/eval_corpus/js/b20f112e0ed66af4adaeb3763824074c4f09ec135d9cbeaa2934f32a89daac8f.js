
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v1 = {};
FuzzerInjectionPoint(3);
    function f3(a4) {
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    const v6 = Symbol.toPrimitive;
FuzzerInjectionPoint(6);
    Uint8ClampedArray[v6] = f3;
FuzzerInjectionPoint(7);
    const v9 = new Int32Array(3069);
FuzzerInjectionPoint(8);
    for (let v10 = 0; v10 < 5; v10++) {
FuzzerInjectionPoint(9);
        function f11() {
FuzzerInjectionPoint(10);
            return Symbol;
FuzzerInjectionPoint(11);
        }
FuzzerInjectionPoint(12);
        const v12 = v9[v10];
FuzzerInjectionPoint(13);
        const v15 = new BigUint64Array(32);
FuzzerInjectionPoint(14);
        for (const v16 in v15) {
FuzzerInjectionPoint(15);
        }
FuzzerInjectionPoint(16);
        v12 >> v12;
FuzzerInjectionPoint(17);
    }
FuzzerInjectionPoint(18);
    return v6;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
f0();
FuzzerInjectionPoint(21);