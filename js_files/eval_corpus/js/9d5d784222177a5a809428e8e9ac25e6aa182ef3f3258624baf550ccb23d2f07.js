
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
gc();
FuzzerInjectionPoint(2);
const v2 = [-1050429355];
FuzzerInjectionPoint(3);
v2.unshift(v2, gc, gc);
FuzzerInjectionPoint(4);
[1073741824,-2147483648,-536870912,0,6,536870887,-9007199254740991];
FuzzerInjectionPoint(5);
function f6(a7, a8, a9) {
FuzzerInjectionPoint(6);
    let v11 = [-1e-15,5.0,-1e-15,-1.533228674759964e+308,-669597.1677274972,-1.0];
FuzzerInjectionPoint(7);
    [-0.0];
FuzzerInjectionPoint(8);
    v11 <<= [-1.0,223.11183559709502,1000.0,262814.69661715487,-700.1319223020653,3.022040342482695];
FuzzerInjectionPoint(9);
    Math.PI;
FuzzerInjectionPoint(10);
    const v15 = [0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308];
FuzzerInjectionPoint(11);
    try { v15.reduceRight(); } catch (e) {}
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f6();
FuzzerInjectionPoint(14);
f6();
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f6);
FuzzerInjectionPoint(16);
f6();
FuzzerInjectionPoint(17);