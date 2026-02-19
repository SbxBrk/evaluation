
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = {};
FuzzerInjectionPoint(2);
v2.getOwnPropertyDescriptor = 9;
FuzzerInjectionPoint(3);
const v4 = new Proxy(BigUint64Array, v2);
FuzzerInjectionPoint(4);
const v5 = {};
FuzzerInjectionPoint(5);
function f6(a7, a8) {
FuzzerInjectionPoint(6);
    return a8;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
v5.get = f6;
FuzzerInjectionPoint(9);
const v9 = new Proxy(v4, v5);
FuzzerInjectionPoint(10);
try { v9.toString(); } catch (e) {}
FuzzerInjectionPoint(11);