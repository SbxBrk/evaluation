
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    this[4294967296] = "gwx";
FuzzerInjectionPoint(3);
    return a1;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v5 = {};
FuzzerInjectionPoint(6);
v5.set = f0;
FuzzerInjectionPoint(7);
const v7 = new Proxy(v5, v5);
FuzzerInjectionPoint(8);
v7.preventExtensions = v7;
FuzzerInjectionPoint(9);
Object.seal(v7);
FuzzerInjectionPoint(10);