
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    const v4 = new Proxy(f0, {});
FuzzerInjectionPoint(3);
    v4.prototype = v4;
FuzzerInjectionPoint(4);
    return Proxy;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f0(f0);
FuzzerInjectionPoint(7);