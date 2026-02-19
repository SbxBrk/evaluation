
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v1 = [4096,13,1024,129,1199911847,10,-11,9];
FuzzerInjectionPoint(5);
const v4 = new Proxy(v1, {});
FuzzerInjectionPoint(6);
v4.push(v4, f0);
FuzzerInjectionPoint(7);