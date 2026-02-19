
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-344.28349883263706,761.0987105485929,2.220446049250313e-16,8.298312616712136e+307,-212.84360230832067,-8.00656466117357,0.8209821599295889,3.4326964009430197e+307];
FuzzerInjectionPoint(2);
const v1 = [-1e-15];
FuzzerInjectionPoint(3);
let v2 = new WebAssembly.Global({ value: "f32", mutable: false }, -0.0);
FuzzerInjectionPoint(4);
Object.defineProperty(v2, v0, { writable: true, configurable: true, enumerable: true, value: v1 });
FuzzerInjectionPoint(5);
function f4() {
FuzzerInjectionPoint(6);
    gc();
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
Number.valueOf = f4;
FuzzerInjectionPoint(9);
Number(Number);
FuzzerInjectionPoint(10);