
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = Math.sqrt();
FuzzerInjectionPoint(2);
const v3 = {};
FuzzerInjectionPoint(3);
function f4() {
FuzzerInjectionPoint(4);
    function f5(a6, a7) {
FuzzerInjectionPoint(5);
        return v1;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    return f5;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
Object.defineProperty(v3, "set", { configurable: true, get: f4 });
FuzzerInjectionPoint(10);
const v9 = new Proxy(Int32Array, v3);
FuzzerInjectionPoint(11);
v9[12] = 12;
FuzzerInjectionPoint(12);