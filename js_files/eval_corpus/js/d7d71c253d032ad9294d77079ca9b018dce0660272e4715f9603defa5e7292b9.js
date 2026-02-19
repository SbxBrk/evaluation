
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
    return f2;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
f2.configurable = 257;
FuzzerInjectionPoint(5);
const v5 = new Proxy(Array, { getOwnPropertyDescriptor: f2 });
FuzzerInjectionPoint(6);
v5.__lookupGetter__();
FuzzerInjectionPoint(7);