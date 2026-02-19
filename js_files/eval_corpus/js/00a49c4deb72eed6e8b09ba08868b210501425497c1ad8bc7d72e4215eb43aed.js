
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.f = -9223372036854775807;
FuzzerInjectionPoint(4);
    this.c = -9223372036854775807;
FuzzerInjectionPoint(5);
    this.g = -9223372036854775807;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
new F0();
FuzzerInjectionPoint(8);
const v4 = new F0();
FuzzerInjectionPoint(9);
const v5 = new F0();
FuzzerInjectionPoint(10);
class C6 {

    e;

    static get f() {
FuzzerInjectionPoint(13);
        new BigInt64Array(1499);
FuzzerInjectionPoint(14);
        new Float32Array(5);
FuzzerInjectionPoint(15);
        new Uint16Array(64);
FuzzerInjectionPoint(16);
        return 1499;
FuzzerInjectionPoint(17);
    }

}
FuzzerInjectionPoint(19);
const v17 = new C6();
FuzzerInjectionPoint(20);
let v18;
FuzzerInjectionPoint(21);
try { v18 = v17.constructor(); } catch (e) {}
FuzzerInjectionPoint(22);
v18 ?? v18;
FuzzerInjectionPoint(23);
const v20 = new C6();
FuzzerInjectionPoint(24);
const v21 = new C6();
FuzzerInjectionPoint(25);
[v21,v17,v20,v17,v4];
FuzzerInjectionPoint(26);
const v23 = [v4,v4];
FuzzerInjectionPoint(27);
v23[1] = v23;
FuzzerInjectionPoint(28);
const v24 = [v4,v5,v17,v5,v23];
FuzzerInjectionPoint(29);
v24[2] = v24;
FuzzerInjectionPoint(30);
function f25() {
FuzzerInjectionPoint(31);
    return v24;
FuzzerInjectionPoint(32);
}
FuzzerInjectionPoint(33);
const v26 = [-Infinity,0.7280484454222669,-995780.8517483051];
FuzzerInjectionPoint(34);
v26[2] = v26;
FuzzerInjectionPoint(35);
[-1000000.0,0.5707133310966919,1.0,6.115869712779201e+307,1e-15,6.760088175916886e+307,0.353807304990167,-1.7976931348623157e+308,0.707925276105871,8.451885930621941e+307];
FuzzerInjectionPoint(36);
const v28 = [-2.220446049250313e-16,-1000000000.0,Infinity,1000.0,-1000000.0,1000000.0];
FuzzerInjectionPoint(37);
const v30 = -2;
FuzzerInjectionPoint(38);
v30 >>> v30;
FuzzerInjectionPoint(39);
class C33 {

}
FuzzerInjectionPoint(41);
C33.length = C33;
FuzzerInjectionPoint(42);
C33.name = C33;
FuzzerInjectionPoint(43);
const v35 = Math?.tan;
FuzzerInjectionPoint(44);
try { new v35(v30); } catch (e) {}
FuzzerInjectionPoint(45);
const v37 = Math.log10();
FuzzerInjectionPoint(46);
v37 >>> v37;
FuzzerInjectionPoint(47);
const v39 = [0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308];
FuzzerInjectionPoint(48);
let v40;
FuzzerInjectionPoint(49);
try { v40 = v39.some(v28); } catch (e) {}
FuzzerInjectionPoint(50);
v40 ?? v40;
FuzzerInjectionPoint(51);
const v42 = [-1000000.0];
FuzzerInjectionPoint(52);
function f43(a44, a45, a46) {
FuzzerInjectionPoint(53);
    a44.d = a44;
FuzzerInjectionPoint(54);
    const v47 = a46 ?? a46;
FuzzerInjectionPoint(55);
    v47 ?? v47;
FuzzerInjectionPoint(56);
    a44.caller;
FuzzerInjectionPoint(57);
    a44.g = a44;
FuzzerInjectionPoint(58);
    const v50 = a46 & a46;
FuzzerInjectionPoint(59);
    const v51 = v50 / v50;
FuzzerInjectionPoint(60);
    v51 >> v51;
FuzzerInjectionPoint(61);
    const v53 = a46 / a46;
FuzzerInjectionPoint(62);
    v53 % v53;
FuzzerInjectionPoint(63);
    v53 >> v53;
FuzzerInjectionPoint(64);
    const v56 = { h: v42, [2]: 268435456 };
FuzzerInjectionPoint(65);
    v56[2];
FuzzerInjectionPoint(66);
    let v58;
FuzzerInjectionPoint(67);
    try { v58 = v56.isPrototypeOf(268435456); } catch (e) {}
FuzzerInjectionPoint(68);
    !v58;
FuzzerInjectionPoint(69);
    !v58;
FuzzerInjectionPoint(70);
}
FuzzerInjectionPoint(71);
const v61 = f43(f43, C33);
FuzzerInjectionPoint(72);
v61 ?? v61;
FuzzerInjectionPoint(73);
f43(v39, v42);
FuzzerInjectionPoint(74);
let v64 = 2455;
FuzzerInjectionPoint(75);
v64 << v64;
FuzzerInjectionPoint(76);
const v66 = v64--;
FuzzerInjectionPoint(77);
v66 / v66;
FuzzerInjectionPoint(78);
function f68() {
FuzzerInjectionPoint(79);
    let v69 = -163530867;
FuzzerInjectionPoint(80);
    v69++;
FuzzerInjectionPoint(81);
    function f71(a72) {
FuzzerInjectionPoint(82);
        a72 ?? a72;
FuzzerInjectionPoint(83);
        a72 ?? a72;
FuzzerInjectionPoint(84);
        return { a: v64, a: v69 };
FuzzerInjectionPoint(85);
    }
FuzzerInjectionPoint(86);
    const v76 = f71?.constructor;
FuzzerInjectionPoint(87);
    try { new v76(F0); } catch (e) {}
FuzzerInjectionPoint(88);
    try { new v76(v69); } catch (e) {}
FuzzerInjectionPoint(89);
    f71();
FuzzerInjectionPoint(90);
}
FuzzerInjectionPoint(91);
const v80 = f68();
FuzzerInjectionPoint(92);
v80 ?? v80;
FuzzerInjectionPoint(93);
const v82 = f68();
FuzzerInjectionPoint(94);
v82 ?? v82;
FuzzerInjectionPoint(95);
-163530867 >= -163530867;
FuzzerInjectionPoint(96);
const v87 = { a: -4294967295, a: -163530867 };
FuzzerInjectionPoint(97);
%OptimizeMaglevOnNextCall(f68);
FuzzerInjectionPoint(98);
const v88 = f68();
FuzzerInjectionPoint(99);
v88 ?? v88;
FuzzerInjectionPoint(100);
%OptimizeMaglevOnNextCall(f43);
FuzzerInjectionPoint(101);
f43(f43);