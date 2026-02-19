
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
10 / 10;
FuzzerInjectionPoint(4);
const v9 = !-4294967295;
FuzzerInjectionPoint(5);
v9 - v9;
FuzzerInjectionPoint(6);
Math.cbrt(10);
FuzzerInjectionPoint(7);
new Uint8ClampedArray(821915015);
FuzzerInjectionPoint(8);
f3();
FuzzerInjectionPoint(9);
const v19 = %WasmStruct();
FuzzerInjectionPoint(10);
typeof f3 === "symbol";
FuzzerInjectionPoint(11);
function f23() {
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
class C25 {

}
FuzzerInjectionPoint(15);
for (let v26 = 0; v26 < 5; v26++) {
FuzzerInjectionPoint(16);
    const t15 = "EPSILON";
FuzzerInjectionPoint(17);
    t15[v26] = v26;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
new C25();
FuzzerInjectionPoint(20);
new Uint8Array(2);
FuzzerInjectionPoint(21);
[f3 = 1000000000.0,"EPSILON"];