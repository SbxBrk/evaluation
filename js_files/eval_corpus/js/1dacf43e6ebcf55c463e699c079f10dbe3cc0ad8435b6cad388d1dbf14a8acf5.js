
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [2.6854239825793734e+307,80.64600120192381,-2.220446049250313e-16,-2.0,-2.3979238314543956,-101408.13871766173,0.7624437864169005,0.05121752369009258,1000000.0];
FuzzerInjectionPoint(2);
const v1 = [65628.3631497128,825423.8976658741,-1000000000.0];
FuzzerInjectionPoint(3);
const v2 = [8,-10,268435440,1000,-936];
FuzzerInjectionPoint(4);
function f3() {
FuzzerInjectionPoint(5);
    return v0;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
v2[Symbol.toPrimitive] = f3;
FuzzerInjectionPoint(8);
const v6 = v1[0];
FuzzerInjectionPoint(9);
function f7() {
FuzzerInjectionPoint(10);
    function f8(a9) {
FuzzerInjectionPoint(11);
        return v2 != a9;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    let v11;
FuzzerInjectionPoint(14);
    try { v11 = f8(v6); } catch (e) {}
FuzzerInjectionPoint(15);
    return v11;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f7();
FuzzerInjectionPoint(18);
f7();
FuzzerInjectionPoint(19);
%OptimizeMaglevOnNextCall(f7);
FuzzerInjectionPoint(20);
f7();
FuzzerInjectionPoint(21);