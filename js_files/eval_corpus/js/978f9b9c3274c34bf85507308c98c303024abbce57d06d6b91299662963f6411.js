
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [1000000.0,3.0,-5.0,-8.310665545275495e+307,3.0,-36798.609153738245,1.1941889904629903,-338.16676732544806,5.038419140721442e+307,1.4782908137716508e+308];
FuzzerInjectionPoint(2);
const v1 = [v0,v0];
FuzzerInjectionPoint(3);
function f2(a3, a4) {
FuzzerInjectionPoint(4);
    const v6 = ({}).constructor;
FuzzerInjectionPoint(5);
    v6.values(a3);
FuzzerInjectionPoint(6);
    v6.preventExtensions(a4);
FuzzerInjectionPoint(7);
    return v0;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f2(v0, v1);
FuzzerInjectionPoint(10);
f2(v1);
FuzzerInjectionPoint(11);