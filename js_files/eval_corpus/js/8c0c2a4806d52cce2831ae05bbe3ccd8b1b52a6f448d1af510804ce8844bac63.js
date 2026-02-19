
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = 469689805n;
FuzzerInjectionPoint(2);
class C3 {

    static 1959596639;

    #c = -1024n;

    set g(a5) {
FuzzerInjectionPoint(6);
        v1 <<= a5;
FuzzerInjectionPoint(7);
        this[643968185] = a5;
FuzzerInjectionPoint(8);
        super[this];
FuzzerInjectionPoint(9);
    }

    set h(a8) {
FuzzerInjectionPoint(11);
        try {
FuzzerInjectionPoint(12);
            a8.#c;
FuzzerInjectionPoint(13);
        } catch(e10) {
FuzzerInjectionPoint(14);
        }
FuzzerInjectionPoint(15);
        try {
FuzzerInjectionPoint(16);
            this.#c = a8;
FuzzerInjectionPoint(17);
        } catch(e11) {
FuzzerInjectionPoint(18);
        }
FuzzerInjectionPoint(19);
    }

}
FuzzerInjectionPoint(21);
const v12 = new C3();
FuzzerInjectionPoint(22);
new C3();
FuzzerInjectionPoint(23);
const v14 = new C3();
FuzzerInjectionPoint(24);
const v15 = v14?.constructor;
FuzzerInjectionPoint(25);
try { new v15(); } catch (e) {}
FuzzerInjectionPoint(26);
/(?<!a)/udi;
FuzzerInjectionPoint(27);
/Da[bc]d9a\fb\nc\rd\te\vfca(?!b)a\Bb/mud.flags;
FuzzerInjectionPoint(28);
const v20 = /8I/mudsgi;
FuzzerInjectionPoint(29);
const v21 = v20?.test;
FuzzerInjectionPoint(30);
try { new v21(v14); } catch (e) {}
FuzzerInjectionPoint(31);
try { ("toString").charCodeAt(v20); } catch (e) {}
FuzzerInjectionPoint(32);
const t31 = "2116755475";
FuzzerInjectionPoint(33);
t31[9] = "2116755475";
FuzzerInjectionPoint(34);
class C32 {

}
FuzzerInjectionPoint(36);
try { C32.call("Ass"); } catch (e) {}
FuzzerInjectionPoint(37);
Math.log10();
FuzzerInjectionPoint(38);
const v36 = [0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308];
FuzzerInjectionPoint(39);
const v37 = [-1000000.0];
FuzzerInjectionPoint(40);
v37[0] = v37;
FuzzerInjectionPoint(41);
function f38(a39, a40, a41) {
FuzzerInjectionPoint(42);
    a39.e = a39;
FuzzerInjectionPoint(43);
    try { a40.apply("Ass", v12); } catch (e) {}
FuzzerInjectionPoint(44);
    a39.caller;
FuzzerInjectionPoint(45);
    a39.g = a39;
FuzzerInjectionPoint(46);
    const v44 = a41 & a41;
FuzzerInjectionPoint(47);
    v44 / v44;
FuzzerInjectionPoint(48);
    a41 / a41;
FuzzerInjectionPoint(49);
    const v47 = { h: v37, [2]: 268435456 };
FuzzerInjectionPoint(50);
    let v48;
FuzzerInjectionPoint(51);
    try { v48 = v47.isPrototypeOf(268435456); } catch (e) {}
FuzzerInjectionPoint(52);
    v48 || v48;
FuzzerInjectionPoint(53);
    !v48;
FuzzerInjectionPoint(54);
}
FuzzerInjectionPoint(55);
f38(f38, C32);
FuzzerInjectionPoint(56);
f38(v36, v37);
FuzzerInjectionPoint(57);
%OptimizeMaglevOnNextCall(f38);
FuzzerInjectionPoint(58);
f38(f38);