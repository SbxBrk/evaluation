
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-3.0,-773.4788832526453,-734.2912103010619,-606.9553478437184,-5.0,Infinity,-1e-15,-339.9225471978515];
FuzzerInjectionPoint(2);
function f1(a2, a3) {
FuzzerInjectionPoint(3);
    return f1;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
v0[Symbol.toPrimitive] = f1;
FuzzerInjectionPoint(6);
function f6(a7) {
FuzzerInjectionPoint(7);
    return v0;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
v0.toString = f6;
FuzzerInjectionPoint(10);
const v8 = [-1000000000000.0,-1000000.0,-1.4219258117165311e+308];
FuzzerInjectionPoint(11);
function f9(a10) {
FuzzerInjectionPoint(12);
    a10[2] = a10;
FuzzerInjectionPoint(13);
    function f11(a12, a13) {
FuzzerInjectionPoint(14);
        return v8;
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    a10[Symbol.toPrimitive] = f11;
FuzzerInjectionPoint(17);
    return f9;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f9(v8);
FuzzerInjectionPoint(20);
f9(v0);
FuzzerInjectionPoint(21);