
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-19306,-1073741824,-1073741824,-34262,-10,128];
FuzzerInjectionPoint(2);
const v3 = new Proxy(v0, {});
FuzzerInjectionPoint(3);
function f4() {
FuzzerInjectionPoint(4);
    return v0;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
function f5(a6) {
FuzzerInjectionPoint(7);
    return a6;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
Object.defineProperty(v3, "toString", { configurable: true, enumerable: true, get: f4, set: f5 });
FuzzerInjectionPoint(10);
Object.seal(v3);
FuzzerInjectionPoint(11);