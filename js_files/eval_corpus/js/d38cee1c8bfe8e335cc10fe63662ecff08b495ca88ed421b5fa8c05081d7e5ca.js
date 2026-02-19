
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3, a4) {
FuzzerInjectionPoint(2);
    return {};
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v6 = [4096,13,1024,129,1199911847,10,-11,9];
FuzzerInjectionPoint(5);
const v7 = {};
FuzzerInjectionPoint(6);
v7.defineProperty = f0;
FuzzerInjectionPoint(7);
const v9 = new Proxy(v6, v7);
FuzzerInjectionPoint(8);
function f10() {
FuzzerInjectionPoint(9);
    return v6;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
Object.defineProperty(v9, "toString", { configurable: true, enumerable: true, get: f10 });
FuzzerInjectionPoint(12);