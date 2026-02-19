
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = Float64Array.BYTES_PER_ELEMENT;
FuzzerInjectionPoint(2);
const v3 = [0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308];
FuzzerInjectionPoint(3);
function f5(a6, a7, a8) {
FuzzerInjectionPoint(4);
    a6 + a6;
FuzzerInjectionPoint(5);
    const v10 = a8++;
FuzzerInjectionPoint(6);
    function f11(a12) {
FuzzerInjectionPoint(7);
        const v14 = ("-5")[1];
FuzzerInjectionPoint(8);
        v14 == v14;
FuzzerInjectionPoint(9);
        class C16 {

            static n(a18, a19) {
FuzzerInjectionPoint(11);
                a18.every(v14);
FuzzerInjectionPoint(12);
            }

        }
FuzzerInjectionPoint(14);
        return v3;
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    f11();
FuzzerInjectionPoint(17);
    v10 - v10;
FuzzerInjectionPoint(18);
    return v10;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
f5(v2, "getOwnPropertyDescriptor", v2);
FuzzerInjectionPoint(21);
const v24 = f5(v3, v3, -4);
FuzzerInjectionPoint(22);
%OptimizeMaglevOnNextCall(f5);
FuzzerInjectionPoint(23);
f5(v3, v24, f5);