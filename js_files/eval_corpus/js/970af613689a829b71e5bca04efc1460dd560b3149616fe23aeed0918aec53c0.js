
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F2() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v6 = new Proxy(F2, {});
FuzzerInjectionPoint(5);
const t4 = constructor(constructor, Proxy, Proxy);
FuzzerInjectionPoint(6);
t4.__proto__ = v6;
FuzzerInjectionPoint(7);
constructor &&= Uint8ClampedArray;
FuzzerInjectionPoint(8);