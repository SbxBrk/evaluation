
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    a1.a = a1;
FuzzerInjectionPoint(3);
    function f2(a3) {
FuzzerInjectionPoint(4);
        return f2;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    for (let i6 = 0, i7 = 10;

        (() => {
FuzzerInjectionPoint(8);
            const v8 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(9);
            for (let v9 = 0; v9 < 5; v9++) {
FuzzerInjectionPoint(10);
                v8[v9];
FuzzerInjectionPoint(11);
            }
FuzzerInjectionPoint(12);
            const v11 = [0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308];
FuzzerInjectionPoint(13);
            const v12 = [-3.514511838138425e+307,-1.7976931348623157e+308,-1.4515033196894892e+308];
FuzzerInjectionPoint(14);
            try { v12.findIndex(v11); } catch (e) {}
FuzzerInjectionPoint(15);
            return i7;
FuzzerInjectionPoint(16);
        })();

        i7--) {
FuzzerInjectionPoint(18);
        f2.a = f2;
FuzzerInjectionPoint(19);
    }
FuzzerInjectionPoint(20);
    return f0;
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
const v19 = f0(f0);
FuzzerInjectionPoint(23);
f0(v19);
FuzzerInjectionPoint(24);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(25);
f0(v19);