
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Int8Array(Int8Array);
FuzzerInjectionPoint(2);
const v3 = /\cj\cJ\ci\cI\ck\cK[\cZ]/mudgy;
FuzzerInjectionPoint(3);
function f4() {
FuzzerInjectionPoint(4);
    v3.a = v3;
FuzzerInjectionPoint(5);
    try { Math.ceil(v3); } catch (e) {}
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f4();
FuzzerInjectionPoint(8);
f4();
FuzzerInjectionPoint(9);
%OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(10);
f4();
FuzzerInjectionPoint(11);