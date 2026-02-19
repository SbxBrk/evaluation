
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    const v4 = Array(122);
FuzzerInjectionPoint(3);
    const v5 = [1000000000.0,185453.66805808875,887.1083108101639,-Infinity,2.2250738585072014e-308,-9.96501636426367e+307];
FuzzerInjectionPoint(4);
    ({ __proto__: v4, ...v5 }).toLocaleString(a1, f0);
FuzzerInjectionPoint(5);
    return v5;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
function f8() {
FuzzerInjectionPoint(8);
    const v9 = %WasmStruct();
FuzzerInjectionPoint(9);
    for (let v10 = 0; v10 < 5; v10++) {
FuzzerInjectionPoint(10);
        v9[v10] = v10;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    return f0;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
Object.defineProperty(f0, "useGrouping", { configurable: true, get: f8 });
FuzzerInjectionPoint(15);
try { f0(f8); } catch (e) {}
FuzzerInjectionPoint(16);