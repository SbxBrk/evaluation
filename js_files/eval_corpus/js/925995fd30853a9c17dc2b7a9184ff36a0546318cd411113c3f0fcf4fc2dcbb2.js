
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v1 = [f0];
FuzzerInjectionPoint(5);
v1.set = f0;
FuzzerInjectionPoint(6);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(7);
    return a3;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v8 = new Proxy(v1, { getOwnPropertyDescriptor: f2 });
FuzzerInjectionPoint(10);
Object.defineProperty(v8, "value", { configurable: true, enumerable: true, value: Proxy });
FuzzerInjectionPoint(11);
try { v8.splice(f0, Proxy, v8); } catch (e) {}
FuzzerInjectionPoint(12);