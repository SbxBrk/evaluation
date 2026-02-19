
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let v4 = 0; v4 < 96; v4++) {
FuzzerInjectionPoint(2);
    const v5 = %WasmStruct();
FuzzerInjectionPoint(3);
    const v6 = "function" ** v4;
FuzzerInjectionPoint(4);
    try {
FuzzerInjectionPoint(5);
        ("function").concat(v6, "ROka", v6, v5);
FuzzerInjectionPoint(6);
    } catch(e8) {
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
let v9 = -908592872n;
FuzzerInjectionPoint(10);
v9--;
FuzzerInjectionPoint(11);
gc();
FuzzerInjectionPoint(12);
BigUint64Array.prototype = BigUint64Array;
FuzzerInjectionPoint(13);