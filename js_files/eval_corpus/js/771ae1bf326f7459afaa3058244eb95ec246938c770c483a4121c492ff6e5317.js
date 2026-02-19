
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-1e-15,906.3820157808566,1000000.0,-19504.868524338817,-2.7967137025373567,-4.514949428413207];
FuzzerInjectionPoint(2);
let v1;
FuzzerInjectionPoint(3);
try { v1 = v0.keys(); } catch (e) {}
FuzzerInjectionPoint(4);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(5);
    const v6 = a4 / a4;
FuzzerInjectionPoint(6);
    const t5 = {};
FuzzerInjectionPoint(7);
    t5.d = v1;
FuzzerInjectionPoint(8);
    const t7 = {};
FuzzerInjectionPoint(9);
    t7.b = v6;
FuzzerInjectionPoint(10);
    return a3;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v9 = f2();
FuzzerInjectionPoint(13);
const v10 = f2(v9, v9, v1);
FuzzerInjectionPoint(14);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(15);
f2(v9, v10, v0);
FuzzerInjectionPoint(16);