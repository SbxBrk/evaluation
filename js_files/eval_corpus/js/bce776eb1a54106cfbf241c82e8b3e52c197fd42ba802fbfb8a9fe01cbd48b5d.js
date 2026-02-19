
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-16148.591202416457,-51.9214568897313,960446.5914759454,-1000.0];
FuzzerInjectionPoint(2);
function f3() {
FuzzerInjectionPoint(3);
    return f3;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
Map.__proto__ = v1;
FuzzerInjectionPoint(6);
f3 >>> f3;
FuzzerInjectionPoint(7);
new BigInt64Array();
FuzzerInjectionPoint(8);
let v12 = new WebAssembly.Memory({ initial: 6, address: 'i32' });
FuzzerInjectionPoint(9);
try { v12.grow(); } catch (e) {}
FuzzerInjectionPoint(10);
gc({ execution: "async" });
FuzzerInjectionPoint(11);
new Float32Array(11);
FuzzerInjectionPoint(12);
new Int8Array(5);
FuzzerInjectionPoint(13);
function f27() {
FuzzerInjectionPoint(14);
    return 128;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
Date.constructor;
FuzzerInjectionPoint(17);
Uint8Array.valueOf = f27;
FuzzerInjectionPoint(18);