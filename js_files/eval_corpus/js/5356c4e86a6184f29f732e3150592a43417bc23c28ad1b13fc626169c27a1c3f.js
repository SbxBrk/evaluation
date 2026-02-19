
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    9;

    static #o(a5) {
FuzzerInjectionPoint(4);
    }

}
FuzzerInjectionPoint(6);
C3[9] = C3;
FuzzerInjectionPoint(7);
new C3();
FuzzerInjectionPoint(8);
try { new C3(C3); } catch (e) {}

C3[9] = C3;
FuzzerInjectionPoint(10);
true || true;
FuzzerInjectionPoint(11);
296.20403186445355 & 296.20403186445355;
FuzzerInjectionPoint(12);
-1.0 !== -1.0;
FuzzerInjectionPoint(13);
[1e-15,1.0,1000000000000.0,-871359.133757603,-89.51975603856727];
FuzzerInjectionPoint(14);
[-335.1310085801522,-1000000.0,-1000000000000.0];
FuzzerInjectionPoint(15);
268435456 - 268435456;
FuzzerInjectionPoint(16);
let v24 = 268435456 - 268435456;
FuzzerInjectionPoint(17);
v24++;
FuzzerInjectionPoint(18);
class C26 {

}
FuzzerInjectionPoint(20);
const v28 = Math.log10(Math);
FuzzerInjectionPoint(21);
v28 - v28;
FuzzerInjectionPoint(22);
const v30 = [0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308];

v30[1430];
FuzzerInjectionPoint(24);
v30[8];

const v34 = [-1000000.0];
FuzzerInjectionPoint(26);
function f35(a36, a37, a38) {
FuzzerInjectionPoint(27);
    a36.caller;

    a36.g = a36;
FuzzerInjectionPoint(29);
    const v40 = a38 & a38;
FuzzerInjectionPoint(30);
    v40 / v40;
FuzzerInjectionPoint(31);
    a38 / a38;
FuzzerInjectionPoint(32);
    const v43 = { h: v34, [2]: 268435456 };
FuzzerInjectionPoint(33);
    let v44;
FuzzerInjectionPoint(34);
    try { v44 = v43.isPrototypeOf(268435456); } catch (e) {}
FuzzerInjectionPoint(35);
    !v44;
FuzzerInjectionPoint(36);
}
FuzzerInjectionPoint(37);
const v46 = f35(f35, C26, v28);
FuzzerInjectionPoint(38);
try { v46(); } catch (e) {}
FuzzerInjectionPoint(39);
f35(v30, v34, -4);

%OptimizeMaglevOnNextCall(f35);
FuzzerInjectionPoint(41);
f35(f35);