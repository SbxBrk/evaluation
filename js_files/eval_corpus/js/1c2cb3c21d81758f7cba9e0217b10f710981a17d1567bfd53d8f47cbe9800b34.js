
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = [4096,13,1024,129,1199911847,10,-11,9];
FuzzerInjectionPoint(2);
const v6 = new Proxy(v3, {});
FuzzerInjectionPoint(3);
function f13(a14, a15, a16, a17) {
FuzzerInjectionPoint(4);
    'use strict';
FuzzerInjectionPoint(5);
    Math.min(a15);
FuzzerInjectionPoint(6);
    return 4384;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f13(257, v6);
FuzzerInjectionPoint(9);