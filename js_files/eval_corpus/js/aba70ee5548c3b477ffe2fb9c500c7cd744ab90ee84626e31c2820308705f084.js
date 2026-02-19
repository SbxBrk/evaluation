
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    gc({ execution: "async", type: "minor" });
FuzzerInjectionPoint(3);
    const v8 = {};
FuzzerInjectionPoint(4);
    v8.e = v8;
FuzzerInjectionPoint(5);
    const v10 = Array();
FuzzerInjectionPoint(6);
    const v12 = ({ __proto__: v10 }).concat();
FuzzerInjectionPoint(7);
    const t6 = Array(65537);
FuzzerInjectionPoint(8);
    t6.length %= ("boolean").length;
FuzzerInjectionPoint(9);
    const v18 = v12?.__defineSetter__;
FuzzerInjectionPoint(10);
    try { new v18(v12, f0); } catch (e) {}
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const t11 = [-596992.2717851705,1.3656356845740762e+308];
FuzzerInjectionPoint(13);
t11[102] = 4.026631137069517e+307;
FuzzerInjectionPoint(14);
gc();
FuzzerInjectionPoint(15);
f0();
FuzzerInjectionPoint(16);
f0();
FuzzerInjectionPoint(17);
f0();
FuzzerInjectionPoint(18);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(19);
f0();
FuzzerInjectionPoint(20);