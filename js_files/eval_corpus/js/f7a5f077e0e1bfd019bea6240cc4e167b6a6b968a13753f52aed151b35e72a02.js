
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [Infinity,1.7976931348623157e+308,2.2250738585072014e-308,-2.2250738585072014e-308,-5.0,1.555167003101449e+308,-803281.2510606868];
FuzzerInjectionPoint(2);
const v1 = [1000000.0,3.0,-5.0,-8.310665545275495e+307,3.0,-36798.609153738245,1.1941889904629903,-338.16676732544806,5.038419140721442e+307,1.4782908137716508e+308];
FuzzerInjectionPoint(3);
v1.push(v0);
FuzzerInjectionPoint(4);
function f3(a4, a5) {
FuzzerInjectionPoint(5);
    const v7 = ({}).constructor;
FuzzerInjectionPoint(6);
    v7.values(a4);
FuzzerInjectionPoint(7);
    v7.preventExtensions(a5);
FuzzerInjectionPoint(8);
    return a4;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f3(v1, v1);
FuzzerInjectionPoint(11);
f3(v1);
FuzzerInjectionPoint(12);