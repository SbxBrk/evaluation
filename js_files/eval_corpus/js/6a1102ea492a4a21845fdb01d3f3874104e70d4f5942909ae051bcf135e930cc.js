
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
const v3 = new Float64Array(512);
FuzzerInjectionPoint(4);
new Uint16Array(2808);
FuzzerInjectionPoint(5);
const v9 = new Uint32Array(1820);
FuzzerInjectionPoint(6);
new Array(0);
FuzzerInjectionPoint(7);
for (const v13 in v3) {
FuzzerInjectionPoint(8);
    try {
FuzzerInjectionPoint(9);
        Array(1820);
FuzzerInjectionPoint(10);
    } catch(e15) {
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
try { Array(...v9, ...Array, Uint32Array, Float64Array, 512); } catch (e) {}
FuzzerInjectionPoint(14);
1820 | (v3 ^ Float64Array);
FuzzerInjectionPoint(15);
2808 !== v9 ? 2808 : v9;
FuzzerInjectionPoint(16);