
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Date();
FuzzerInjectionPoint(2);
let v2;
FuzzerInjectionPoint(3);
try { v2 = v1.valueOf(); } catch (e) {}
FuzzerInjectionPoint(4);
new WeakMap();
FuzzerInjectionPoint(5);
let v5 = 4294967296;
FuzzerInjectionPoint(6);
v5--;
FuzzerInjectionPoint(7);
function f7() {
FuzzerInjectionPoint(8);
    v2[0];
FuzzerInjectionPoint(9);
    Math.LN2 = v2;
FuzzerInjectionPoint(10);
    return -5.918996314904348 !== v5;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f7();
FuzzerInjectionPoint(13);
f7();
FuzzerInjectionPoint(14);
%OptimizeMaglevOnNextCall(f7);
FuzzerInjectionPoint(15);
f7();
FuzzerInjectionPoint(16);