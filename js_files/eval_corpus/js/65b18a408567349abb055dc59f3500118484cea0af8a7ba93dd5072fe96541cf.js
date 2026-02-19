
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [1000000.0,3.0,-5.0,-8.310665545275495e+307,3.0,-36798.609153738245,1.1941889904629903,-338.16676732544806,5.038419140721442e+307,1.4782908137716508e+308];
FuzzerInjectionPoint(2);
const v2 = [];
FuzzerInjectionPoint(3);
v2.unshift(undefined);
FuzzerInjectionPoint(4);
function f4(a5, a6) {
FuzzerInjectionPoint(5);
    const v8 = ({}).constructor;
FuzzerInjectionPoint(6);
    v8.freeze(a5);
FuzzerInjectionPoint(7);
    v8.preventExtensions(a6);
FuzzerInjectionPoint(8);
    return v1;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f4(v1, v2);
FuzzerInjectionPoint(11);
f4(v2);
FuzzerInjectionPoint(12);