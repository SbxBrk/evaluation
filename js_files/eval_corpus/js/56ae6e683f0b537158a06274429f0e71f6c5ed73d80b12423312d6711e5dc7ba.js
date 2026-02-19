
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

}
FuzzerInjectionPoint(3);
const v6 = [0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308];
FuzzerInjectionPoint(4);
function f8(a9, a10, a11) {
FuzzerInjectionPoint(5);
    a11++;
FuzzerInjectionPoint(6);
    const v13 = { ..."undefined", 2: a11 };
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f8(f8(v6, v6, -4), f8, 268435456);
FuzzerInjectionPoint(9);
%OptimizeMaglevOnNextCall(f8);
FuzzerInjectionPoint(10);
f8();
FuzzerInjectionPoint(11);
const v17 = new C3(10);
FuzzerInjectionPoint(12);
new C3(10);
FuzzerInjectionPoint(13);
const v19 = new C3(v17);
FuzzerInjectionPoint(14);
function f20() {
FuzzerInjectionPoint(15);
    return -2147483649;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
class C21 {

    [-2147483649];

}
FuzzerInjectionPoint(20);
new C21(-2147483649, C21, f20);
FuzzerInjectionPoint(21);
new C21(10, v19, v19);
FuzzerInjectionPoint(22);
new C21(4294967297, v17, v19);
FuzzerInjectionPoint(23);
const v27 = [[1073741823,4294967297,-1837239968,30512,-2009818497,-15,268435441,16853,1935601407]];
FuzzerInjectionPoint(24);
v27[Symbol.isConcatSpreadable] = v27;