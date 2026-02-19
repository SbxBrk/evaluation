
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    return f1;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v4 = new Proxy(Array, { getOwnPropertyDescriptor: f1 });
FuzzerInjectionPoint(5);
try { v4.__lookupGetter__(Array, Proxy, v4, v4); } catch (e) {}
FuzzerInjectionPoint(6);