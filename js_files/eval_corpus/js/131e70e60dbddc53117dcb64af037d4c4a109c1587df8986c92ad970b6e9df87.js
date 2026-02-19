
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v1 = [512,9];
FuzzerInjectionPoint(3);
    const v2 = [-9007199254740991,16,723481485,34814,10,2147483649,-128,65537];
FuzzerInjectionPoint(4);
    for (let v3 = 0; v3 < 5; v3++) {
FuzzerInjectionPoint(5);
        function f4(a5, a6, a7) {
FuzzerInjectionPoint(6);
            const v8 = [0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308];
FuzzerInjectionPoint(7);
            v8.lastIndexOf();
FuzzerInjectionPoint(8);
            try { v8.reduceRight(); } catch (e) {}
FuzzerInjectionPoint(9);
            return f0;
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
        f4();
FuzzerInjectionPoint(12);
        delete v3[v2];
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    function f14() {
FuzzerInjectionPoint(15);
        return Math;
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    f14();
FuzzerInjectionPoint(18);
    const v16 = Math.round(Math);
FuzzerInjectionPoint(19);
    function F18(a20, a21, a22, a23) {
FuzzerInjectionPoint(20);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(21);
    }
FuzzerInjectionPoint(22);
    F18 * 9;
FuzzerInjectionPoint(23);
    function F25(a27, a28) {
FuzzerInjectionPoint(24);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(25);
        this.e = v1;
FuzzerInjectionPoint(26);
    }
FuzzerInjectionPoint(27);
    new F25();
FuzzerInjectionPoint(28);
    function F30(a32, a33) {
FuzzerInjectionPoint(29);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(30);
    }
FuzzerInjectionPoint(31);
    new F30(v16);
FuzzerInjectionPoint(32);
    return f0;
FuzzerInjectionPoint(33);
}
FuzzerInjectionPoint(34);
f0();
FuzzerInjectionPoint(35);
f0();
FuzzerInjectionPoint(36);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(37);
f0();
FuzzerInjectionPoint(38);