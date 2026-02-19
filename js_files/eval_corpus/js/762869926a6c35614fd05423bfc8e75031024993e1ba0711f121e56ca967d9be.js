
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = new WebAssembly.Memory({ initial: 2, maximum: 62052, address: 'i32' });
FuzzerInjectionPoint(2);
const v1 = %WasmArray();
FuzzerInjectionPoint(3);
v0.grow(1000.0);
FuzzerInjectionPoint(4);
Float32Array.length;
FuzzerInjectionPoint(5);
new Float32Array(1565585330);
FuzzerInjectionPoint(6);
function f10(a11) {
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f10 ?? f10;
FuzzerInjectionPoint(9);