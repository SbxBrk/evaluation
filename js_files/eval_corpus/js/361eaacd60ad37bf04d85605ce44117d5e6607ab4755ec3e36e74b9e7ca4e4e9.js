
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    function f2(a3) {
FuzzerInjectionPoint(3);
        return f0;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    for (let i6 = 0, i7 = 10;

        (() => {
FuzzerInjectionPoint(7);
            function f8() {
FuzzerInjectionPoint(8);
                return a1;
FuzzerInjectionPoint(9);
            }
FuzzerInjectionPoint(10);
            f8();
FuzzerInjectionPoint(11);
            function f10() {
FuzzerInjectionPoint(12);
                return f8;
FuzzerInjectionPoint(13);
            }
FuzzerInjectionPoint(14);
            ("undefined").fontcolor(a1, f0);
FuzzerInjectionPoint(15);
            Float64Array.prototype = Float64Array;
FuzzerInjectionPoint(16);
            const v15 = [0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308];
FuzzerInjectionPoint(17);
            const v16 = [-1000000.0];
FuzzerInjectionPoint(18);
            const v17 = [-3.514511838138425e+307,-1.7976931348623157e+308,-1.4515033196894892e+308];
FuzzerInjectionPoint(19);
            v17.splice();
FuzzerInjectionPoint(20);
            function f19(a20, a21, a22) {
FuzzerInjectionPoint(21);
                const v23 = { h: v16, b: v17 };
FuzzerInjectionPoint(22);
                return a22;
FuzzerInjectionPoint(23);
            }
FuzzerInjectionPoint(24);
            f19(Array, 2, v15);
FuzzerInjectionPoint(25);
            return i7;
FuzzerInjectionPoint(26);
        })();

        i7--) {
FuzzerInjectionPoint(28);
        f2.a = f2;
FuzzerInjectionPoint(29);
    }
FuzzerInjectionPoint(30);
    return f0;
FuzzerInjectionPoint(31);
}
FuzzerInjectionPoint(32);
const v31 = f0(f0);
FuzzerInjectionPoint(33);
f0(v31);
FuzzerInjectionPoint(34);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(35);
f0(v31);