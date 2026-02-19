
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    let v5;
FuzzerInjectionPoint(3);
    try { v5 = Uint8Array(a3, a3, a3); } catch (e) {}
FuzzerInjectionPoint(4);
    const v7 = [0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308];
FuzzerInjectionPoint(5);
    const v8 = [6.240081298751583e+307,183159.52351184934,-176.21701552695242,Infinity,-8.781520481101143,3.0,NaN,249312.32101403363];
FuzzerInjectionPoint(6);
    Array.fromAsync([-1.0]).finally();
FuzzerInjectionPoint(7);
    const v16 = Math.log2([536870912,4] >> 45324);
FuzzerInjectionPoint(8);
    function f17(a18, a19, a20) {
FuzzerInjectionPoint(9);
        a18.g = v5;
FuzzerInjectionPoint(10);
        a18.e = a18;
FuzzerInjectionPoint(11);
        const v22 = new Int32Array();
FuzzerInjectionPoint(12);
        function f23(a24, a25, a26) {
FuzzerInjectionPoint(13);
            a26--;
FuzzerInjectionPoint(14);
            const v28 = { ...v22 };
FuzzerInjectionPoint(15);
            v28.b = v28;
FuzzerInjectionPoint(16);
            return Array;
FuzzerInjectionPoint(17);
        }
FuzzerInjectionPoint(18);
        f23.d = f23;
FuzzerInjectionPoint(19);
        const t18 = f23(a2, f17, v16);
FuzzerInjectionPoint(20);
        t18(Int32Array);
FuzzerInjectionPoint(21);
        const v31 = { h: v8 };
FuzzerInjectionPoint(22);
        return a18;
FuzzerInjectionPoint(23);
    }
FuzzerInjectionPoint(24);
    function f32() {
FuzzerInjectionPoint(25);
        return v5;
FuzzerInjectionPoint(26);
    }
FuzzerInjectionPoint(27);
    function f33() {
FuzzerInjectionPoint(28);
        return a2;
FuzzerInjectionPoint(29);
    }
FuzzerInjectionPoint(30);
    class C34 extends f33 {

    }
FuzzerInjectionPoint(32);
    function f35(a36) {
FuzzerInjectionPoint(33);
    }
FuzzerInjectionPoint(34);
    Object.defineProperty(f17, "g", { get: f32, set: f35 });
FuzzerInjectionPoint(35);
    f17(f17);
FuzzerInjectionPoint(36);
    f17(v7);
FuzzerInjectionPoint(37);
    return f1;
FuzzerInjectionPoint(38);
}
FuzzerInjectionPoint(39);
const v39 = f1.call(f1, f1, f1);
FuzzerInjectionPoint(40);
f1();
FuzzerInjectionPoint(41);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(42);
f1(f1, v39, v39);