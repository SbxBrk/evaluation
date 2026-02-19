
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
class C2 {

}
FuzzerInjectionPoint(5);
new BigUint64Array(C2, f0);
FuzzerInjectionPoint(6);
-5;
FuzzerInjectionPoint(7);
class C9 {

}
FuzzerInjectionPoint(9);
let v13 = 512;
FuzzerInjectionPoint(10);
v13--;
FuzzerInjectionPoint(11);
const v18 = new BigUint64Array(3916);
FuzzerInjectionPoint(12);
v18.indexOf();
FuzzerInjectionPoint(13);
function f20(a21, a22, a23) {
FuzzerInjectionPoint(14);
    a21 ?? a21;
FuzzerInjectionPoint(15);
    const v25 = a21 ?? a21;
FuzzerInjectionPoint(16);
    const v26 = a22 ?? a22;
FuzzerInjectionPoint(17);
    v26 ?? v26;
FuzzerInjectionPoint(18);
    a22 ?? a22;
FuzzerInjectionPoint(19);
    const v29 = v18[185];
FuzzerInjectionPoint(20);
    v29 * v29;
FuzzerInjectionPoint(21);
    let v31 = 129;
FuzzerInjectionPoint(22);
    v31--;
FuzzerInjectionPoint(23);
    function f34(a35, a36, a37) {
FuzzerInjectionPoint(24);
        const v41 = {

            ...f34,

            get f() {
FuzzerInjectionPoint(27);
                return v31;
FuzzerInjectionPoint(28);
            },

            b: a35,

            h: a36,

            set c(a40) {
FuzzerInjectionPoint(32);
            },

            e: 10,

            a: Int8Array,

            ...a35,

        };
FuzzerInjectionPoint(37);
        return v41;
FuzzerInjectionPoint(38);
    }
FuzzerInjectionPoint(39);
    try { f34(v25, v25, v25); } catch (e) {}
FuzzerInjectionPoint(40);
    const v43 = a21 ?? a21;
FuzzerInjectionPoint(41);
    function f45(a46) {
FuzzerInjectionPoint(42);
    }
FuzzerInjectionPoint(43);
    f45.g = f45;
FuzzerInjectionPoint(44);
    Uint16Array.toString = f45;
FuzzerInjectionPoint(45);
    const v47 = a23 ?? a23;
FuzzerInjectionPoint(46);
    v47 ?? v47;
FuzzerInjectionPoint(47);
    class C51 {

        static [v13] = 16;

        [257];

    }
FuzzerInjectionPoint(51);
    const v52 = {};
FuzzerInjectionPoint(52);
    v43 ?? v43;
FuzzerInjectionPoint(53);
}
FuzzerInjectionPoint(54);
f20();
FuzzerInjectionPoint(55);
f20();
FuzzerInjectionPoint(56);
%OptimizeFunctionOnNextCall(f20);
FuzzerInjectionPoint(57);
f20();
FuzzerInjectionPoint(58);
const v58 = [0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308];
FuzzerInjectionPoint(59);
const v59 = [-1000000.0];
FuzzerInjectionPoint(60);
function f60(a61, a62, a63) {
FuzzerInjectionPoint(61);
    -a63;
FuzzerInjectionPoint(62);
    a63 % a63;
FuzzerInjectionPoint(63);
    let v66 = a63 >>> a63;
FuzzerInjectionPoint(64);
    v66--;
FuzzerInjectionPoint(65);
}
FuzzerInjectionPoint(66);
f60(f60);
FuzzerInjectionPoint(67);
f60(v58);
FuzzerInjectionPoint(68);
%OptimizeMaglevOnNextCall(f60);
FuzzerInjectionPoint(69);
f60(f60, 268435456, v59);