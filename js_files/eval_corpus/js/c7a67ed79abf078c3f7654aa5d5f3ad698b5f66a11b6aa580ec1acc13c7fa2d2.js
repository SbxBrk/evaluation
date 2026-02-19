
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-7n];
FuzzerInjectionPoint(2);
const v2 = [4.0,2.220446049250313e-16,Infinity,0.7671524723174853,-2.2250738585072014e-308,-1000.0];
FuzzerInjectionPoint(3);
function f3(a4) {
FuzzerInjectionPoint(4);
    return v1;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v5 = [0.2577902317551829,1000000000000.0,-0.0];
FuzzerInjectionPoint(7);
const v6 = [-5.0,-4.0];
FuzzerInjectionPoint(8);
function F8(a10, a11, a12) {
FuzzerInjectionPoint(9);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(10);
    a11.toString = f3;
FuzzerInjectionPoint(11);
    a11[1];
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
new F8(v2, constructor);
FuzzerInjectionPoint(14);
const v15 = new F8(v5, v6);
FuzzerInjectionPoint(15);
const t14 = v15.constructor;
FuzzerInjectionPoint(16);
new t14(f3, v1);
FuzzerInjectionPoint(17);