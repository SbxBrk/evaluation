
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    const v6 = Math.cosh(Float32Array);
FuzzerInjectionPoint(3);
    class C7 {

    }
FuzzerInjectionPoint(5);
    function f8(a9, a10, a11) {
FuzzerInjectionPoint(6);
        return v6;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    class C12 extends a4 {

    }
FuzzerInjectionPoint(10);
    const v13 = C12.of(Float32Array, C12, C12, f8);
FuzzerInjectionPoint(11);
    v13.f = v13;
FuzzerInjectionPoint(12);
    const v14 = new Float32Array(C7);
FuzzerInjectionPoint(13);
    const v16 = new Int32Array(C7, v6, a3);
FuzzerInjectionPoint(14);
    const v17 = v16.entries();
FuzzerInjectionPoint(15);
    function f18() {
FuzzerInjectionPoint(16);
        return Float32Array;
FuzzerInjectionPoint(17);
    }
FuzzerInjectionPoint(18);
    const v19 = f18.apply;
FuzzerInjectionPoint(19);
    try { v19(f8, v14); } catch (e) {}
FuzzerInjectionPoint(20);
    function f21() {
FuzzerInjectionPoint(21);
        return v17;
FuzzerInjectionPoint(22);
    }
FuzzerInjectionPoint(23);
    const v22 = f21();
FuzzerInjectionPoint(24);
    function f23(a24, a25, a26) {
FuzzerInjectionPoint(25);
        const v31 = {

            n(a28, a29, a30) {
FuzzerInjectionPoint(27);
                v22.__proto__ = a25;
FuzzerInjectionPoint(28);
                return a30;
FuzzerInjectionPoint(29);
            },

        };
FuzzerInjectionPoint(31);
        return a24;
FuzzerInjectionPoint(32);
    }
FuzzerInjectionPoint(33);
    const v32 = `
FuzzerInjectionPoint(34);
    `;
FuzzerInjectionPoint(35);
    const v33 = [0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308];
FuzzerInjectionPoint(36);
    const v34 = [-1000000.0];
FuzzerInjectionPoint(37);
    function f35(a36, a37, a38) {
FuzzerInjectionPoint(38);
        return a3;
FuzzerInjectionPoint(39);
    }
FuzzerInjectionPoint(40);
    return f35(v33, v34);
FuzzerInjectionPoint(41);
}
FuzzerInjectionPoint(42);
const v40 = f1(Float32Array, Float32Array, Float32Array);
FuzzerInjectionPoint(43);
f1(v40, v40, v40);
FuzzerInjectionPoint(44);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(45);
f1(Float32Array, Float32Array, v40);