
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
const v1 = [4096,13,1024,129,1199911847,10,-11,9];
FuzzerInjectionPoint(4);
const v4 = new Proxy(v1, { getOwnPropertyDescriptor: f0 });
FuzzerInjectionPoint(5);
v4.h = v4;
FuzzerInjectionPoint(6);
const v7 = new Uint8ClampedArray(4096);
FuzzerInjectionPoint(7);
v7.fill(Proxy);
FuzzerInjectionPoint(8);