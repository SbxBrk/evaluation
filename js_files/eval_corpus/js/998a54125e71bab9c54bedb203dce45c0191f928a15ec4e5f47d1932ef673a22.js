
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 extends Array {

}
FuzzerInjectionPoint(3);
class C2 {

}
FuzzerInjectionPoint(5);
const v3 = new C2();
FuzzerInjectionPoint(6);
v3.b = v3;
FuzzerInjectionPoint(7);
function f4(a5, a6, a7) {
FuzzerInjectionPoint(8);
    const v8 = [0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308];
FuzzerInjectionPoint(9);
    function f9(a10, a11, a12) {
FuzzerInjectionPoint(10);
        a10.constructor;
FuzzerInjectionPoint(11);
        function f14(a15, a16) {
FuzzerInjectionPoint(12);
            return a15;
FuzzerInjectionPoint(13);
        }
FuzzerInjectionPoint(14);
        a10.constructor = f14;
FuzzerInjectionPoint(15);
        a10.constructor;
FuzzerInjectionPoint(16);
        return C1;
FuzzerInjectionPoint(17);
    }
FuzzerInjectionPoint(18);
    const v18 = f9(v3);
FuzzerInjectionPoint(19);
    v18.toString(Array, v3, v18, C2);
FuzzerInjectionPoint(20);
    f9(v8);
FuzzerInjectionPoint(21);
    return v18;
FuzzerInjectionPoint(22);
}
FuzzerInjectionPoint(23);
f4(Array, C2, f4(C2, C2, Array));
FuzzerInjectionPoint(24);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(25);
f4();