
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
const v1 = f0();
FuzzerInjectionPoint(4);
for (const v3 in "toTimeString") {
FuzzerInjectionPoint(5);
    function F4(a6, a7, a8) {
FuzzerInjectionPoint(6);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(7);
        const v9 = this?.__defineGetter__;
FuzzerInjectionPoint(8);
        try { new v9(v1, F4); } catch (e) {}
FuzzerInjectionPoint(9);
        ~a7;
FuzzerInjectionPoint(10);
        this.f = v3;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    const v12 = new F4();
FuzzerInjectionPoint(13);
    new F4();
FuzzerInjectionPoint(14);
    new F4(v3, v12);
FuzzerInjectionPoint(15);
    new F4();
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
([0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308])[8];
FuzzerInjectionPoint(18);
function f18(a19, a20, a21) {
FuzzerInjectionPoint(19);
    class C22 {

        constructor(a24) {
FuzzerInjectionPoint(21);
            super.e;
FuzzerInjectionPoint(22);
        }

    }
FuzzerInjectionPoint(24);
    new C22();
FuzzerInjectionPoint(25);
    const v27 = {};
FuzzerInjectionPoint(26);
}
FuzzerInjectionPoint(27);
f18(f18);
FuzzerInjectionPoint(28);
f18();
FuzzerInjectionPoint(29);
%OptimizeMaglevOnNextCall(f18);
FuzzerInjectionPoint(30);
f18();