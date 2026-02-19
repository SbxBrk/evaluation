
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    return Uint32Array;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v3 = [4096,13,1024,129,1199911847,10,-11,9];
FuzzerInjectionPoint(5);
const v4 = {};
FuzzerInjectionPoint(6);
Object.defineProperty(v4, "deleteProperty", { configurable: true, enumerable: true, value: f1 });
FuzzerInjectionPoint(7);
const v6 = new Proxy(v3, v4);
FuzzerInjectionPoint(8);
v6.pop(v6, v4, v3);
FuzzerInjectionPoint(9);