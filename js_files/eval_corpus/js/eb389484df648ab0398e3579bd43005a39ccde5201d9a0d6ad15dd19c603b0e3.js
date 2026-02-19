
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 512;
FuzzerInjectionPoint(2);
v0--;
FuzzerInjectionPoint(3);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(4);
    a3 ?? a3;
FuzzerInjectionPoint(5);
    a4 ?? a4;
FuzzerInjectionPoint(6);
    a4 ?? a4;
FuzzerInjectionPoint(7);
    function f9(a10, a11, a12) {
FuzzerInjectionPoint(8);
        const v13 = { ...f9 };
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    const v14 = a3 ?? a3;
FuzzerInjectionPoint(11);
    function f16(a17) {
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    f16.g = f16;
FuzzerInjectionPoint(14);
    Uint16Array.toString = f16;
FuzzerInjectionPoint(15);
    a5 ?? a5;
FuzzerInjectionPoint(16);
    16 > 16;
FuzzerInjectionPoint(17);
    class C22 {

        static [v0] = 16;

        [257];

    }
FuzzerInjectionPoint(21);
    v14 ?? v14;
FuzzerInjectionPoint(22);
}
FuzzerInjectionPoint(23);
f2();
FuzzerInjectionPoint(24);
f2();
FuzzerInjectionPoint(25);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(26);
f2();
FuzzerInjectionPoint(27);
const v27 = [0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308];
FuzzerInjectionPoint(28);
function f28(a29, a30, a31) {
FuzzerInjectionPoint(29);
    a29.e = a29;
FuzzerInjectionPoint(30);
    -a31;
FuzzerInjectionPoint(31);
    a29.caller;
FuzzerInjectionPoint(32);
    a29.g = a29;
FuzzerInjectionPoint(33);
    let v34 = a31 >>> a31;
FuzzerInjectionPoint(34);
    v34--;
FuzzerInjectionPoint(35);
}
FuzzerInjectionPoint(36);
f28(f28);
FuzzerInjectionPoint(37);
f28(v27);
FuzzerInjectionPoint(38);
%OptimizeMaglevOnNextCall(f28);
FuzzerInjectionPoint(39);
f28(f28);