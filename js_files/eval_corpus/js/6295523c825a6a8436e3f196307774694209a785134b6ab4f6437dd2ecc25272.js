
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = {};
FuzzerInjectionPoint(2);
function f3() {
FuzzerInjectionPoint(3);
    function f4(a5, a6) {
FuzzerInjectionPoint(4);
        return 0.08286209580155246;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    return f4;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
Object.defineProperty(v2, "set", { configurable: true, get: f3 });
FuzzerInjectionPoint(9);
const v8 = new Proxy(Int32Array, v2);
FuzzerInjectionPoint(10);
v8[12] = 12;
FuzzerInjectionPoint(11);