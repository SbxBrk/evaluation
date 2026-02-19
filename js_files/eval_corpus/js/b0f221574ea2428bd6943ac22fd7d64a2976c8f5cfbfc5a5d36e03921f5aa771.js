
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int16Array(255);
FuzzerInjectionPoint(2);
new Uint32Array(v2);
FuzzerInjectionPoint(3);
/()[\cz]ta|b/vy;
FuzzerInjectionPoint(4);
const v12 = /dabc+?aKa*b|c/mugy;
FuzzerInjectionPoint(5);
/Qh[xyz]\p{Nd}/musgy;
FuzzerInjectionPoint(6);
function f14() {
FuzzerInjectionPoint(7);
    return "1415739321";
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v17 = new Uint32Array(3695);
FuzzerInjectionPoint(10);
Object.defineProperty(v12, 0, { configurable: true, enumerable: true, set: f14 });
FuzzerInjectionPoint(11);
const v20 = new Int16Array(222, 255, 3695);
FuzzerInjectionPoint(12);
const t11 = v20.constructor;
FuzzerInjectionPoint(13);
new t11(v17);
FuzzerInjectionPoint(14);
const v25 = new BigUint64Array(7);
FuzzerInjectionPoint(15);
v25.copyWithin();
FuzzerInjectionPoint(16);
const v27 = %WasmStruct();
FuzzerInjectionPoint(17);