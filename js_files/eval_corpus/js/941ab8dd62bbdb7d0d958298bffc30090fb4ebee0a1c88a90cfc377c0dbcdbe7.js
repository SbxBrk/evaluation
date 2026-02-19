
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v5 = new Date();
FuzzerInjectionPoint(5);
v5.getUTCHours();
FuzzerInjectionPoint(6);
function f7() {
FuzzerInjectionPoint(7);
    const v10 = new Int8Array(5);
FuzzerInjectionPoint(8);
    v10[3];
FuzzerInjectionPoint(9);
    ("minor")[4];
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f7();
FuzzerInjectionPoint(12);
f7();
FuzzerInjectionPoint(13);
%OptimizeMaglevOnNextCall(f7);
FuzzerInjectionPoint(14);
f7();
FuzzerInjectionPoint(15);