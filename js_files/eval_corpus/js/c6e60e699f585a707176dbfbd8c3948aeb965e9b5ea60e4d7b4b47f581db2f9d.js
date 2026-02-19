
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 0;
FuzzerInjectionPoint(2);
while (v0 < 30271) {
FuzzerInjectionPoint(3);
    v0++;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
new Proxy(Int16Array, {});
FuzzerInjectionPoint(6);