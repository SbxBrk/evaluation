
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [4096,13,1024,129,1199911847,10,-11,9];
FuzzerInjectionPoint(2);
const v1 = {};
FuzzerInjectionPoint(3);
function f2(a3, a4) {
FuzzerInjectionPoint(4);
    return a4;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
v1.get = f2;
FuzzerInjectionPoint(7);
let v6 = new WebAssembly.Memory({ initial: 6, address: 'i32' });
FuzzerInjectionPoint(8);
v6.constructor = f2;
FuzzerInjectionPoint(9);
const v7 = new Proxy(v0, v1);
FuzzerInjectionPoint(10);
v7[3];
FuzzerInjectionPoint(11);