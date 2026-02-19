
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
/n(ab|cde)/mvg;
FuzzerInjectionPoint(2);
/[a{1,2}?(){,}adN*]/y;
FuzzerInjectionPoint(3);
/(?:a*)+/usg;
FuzzerInjectionPoint(4);
new Map();
FuzzerInjectionPoint(5);
function f11() {
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
new Uint16Array(2390);
FuzzerInjectionPoint(8);
new Float64Array(256);
FuzzerInjectionPoint(9);
new Uint8ClampedArray(1157);
FuzzerInjectionPoint(10);
const v24 = %WasmArray();
FuzzerInjectionPoint(11);
const v25 = %WasmStruct();
FuzzerInjectionPoint(12);
function f26() {
FuzzerInjectionPoint(13);
    return 0.0792974406835324;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
Object.defineProperty(this, "g", { configurable: true, enumerable: true, value: Map });
FuzzerInjectionPoint(16);
new Uint16Array(1157, 256, 2390);
FuzzerInjectionPoint(17);
const v29 = %WasmStruct();
FuzzerInjectionPoint(18);
this.g = 1157;
FuzzerInjectionPoint(19);