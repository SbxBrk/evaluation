
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
for (let v1 = 0; v1 < 100; v1++) {
FuzzerInjectionPoint(5);
    f0();
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v4 = {};
FuzzerInjectionPoint(8);
const v6 = new Proxy(Int32Array, v4);
FuzzerInjectionPoint(9);
v6.__proto__ = v6;
FuzzerInjectionPoint(10);
try { v4.isPrototypeOf(v6); } catch (e) {}
FuzzerInjectionPoint(11);