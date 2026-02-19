
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-4.0,95.29084795503877,263.9405769742823,1.2644298451782732e+308,-1.7976931348623157e+308];
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    try { v1.find(); } catch (e) {}
FuzzerInjectionPoint(4);
    ~Math.log2();
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f2();
FuzzerInjectionPoint(7);
f2();
FuzzerInjectionPoint(8);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(9);
for (let v9 = 0; v9 < 5; v9++) {
FuzzerInjectionPoint(10);
    const t9 = 0;
FuzzerInjectionPoint(11);
    t9["p" + 0] = v9;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f2();
FuzzerInjectionPoint(14);