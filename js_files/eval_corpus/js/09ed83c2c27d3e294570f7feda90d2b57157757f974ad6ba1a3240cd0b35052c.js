
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Int32Array(3173);
FuzzerInjectionPoint(2);
Uint32Array.of();
FuzzerInjectionPoint(3);
new Uint32Array();
FuzzerInjectionPoint(4);
new Uint16Array();
FuzzerInjectionPoint(5);
new Uint32Array();
FuzzerInjectionPoint(6);
[];
FuzzerInjectionPoint(7);
let v12 = new WebAssembly.Memory({ initial: 6, address: 'i32' });
FuzzerInjectionPoint(8);
class C15 {

    static #o(a17) {
FuzzerInjectionPoint(10);
    }

}
FuzzerInjectionPoint(12);
C15[9] = C15;
FuzzerInjectionPoint(13);
new C15();
FuzzerInjectionPoint(14);
C15[9];
FuzzerInjectionPoint(15);
C15[9] = C15;
FuzzerInjectionPoint(16);
true || true;
FuzzerInjectionPoint(17);
[-335.1310085801522,-1000000.0,-1000000000000.0];
FuzzerInjectionPoint(18);
let v29 = 268435456;
FuzzerInjectionPoint(19);
v29 - v29;
FuzzerInjectionPoint(20);
function f33(a34, a35) {
FuzzerInjectionPoint(21);
    a35 / a35;
FuzzerInjectionPoint(22);
}
FuzzerInjectionPoint(23);
try { (268435441).propertyIsEnumerable(); } catch (e) {}
FuzzerInjectionPoint(24);
f33();
FuzzerInjectionPoint(25);
6.895148335294309 << 6.895148335294309;
FuzzerInjectionPoint(26);
65535 - 65535;
FuzzerInjectionPoint(27);
function F49() {
FuzzerInjectionPoint(28);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(29);
}
FuzzerInjectionPoint(30);
const v58 = {

    p(a52, a53) {
FuzzerInjectionPoint(32);
        const v54 = {};
FuzzerInjectionPoint(33);
        new Proxy();
FuzzerInjectionPoint(34);
        let v57 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);
FuzzerInjectionPoint(35);
        return v57;
FuzzerInjectionPoint(36);
    },

};
FuzzerInjectionPoint(38);
try {
FuzzerInjectionPoint(39);
const t0 = "p";
FuzzerInjectionPoint(40);
new t0(8661n, BigUint64Array);
FuzzerInjectionPoint(41);
} catch (e) {}
FuzzerInjectionPoint(42);
new BigInt64Array(256);
FuzzerInjectionPoint(43);
Float32Array.b = Float32Array;
FuzzerInjectionPoint(44);
new Uint8Array();
FuzzerInjectionPoint(45);
function f70(a71, a72, a73, a74) {
FuzzerInjectionPoint(46);
    return { 233: a71 };
FuzzerInjectionPoint(47);
}
FuzzerInjectionPoint(48);
const t47 = 3;
FuzzerInjectionPoint(49);
t47[Symbol] = f70;
FuzzerInjectionPoint(50);
const v77 = f70();
FuzzerInjectionPoint(51);
try { v77.toLocaleString(); } catch (e) {}
FuzzerInjectionPoint(52);
function f79(a80, a81) {
FuzzerInjectionPoint(53);
    const v82 = {};
FuzzerInjectionPoint(54);
}
FuzzerInjectionPoint(55);
const v83 = f79();
FuzzerInjectionPoint(56);
try { v83.toString(); } catch (e) {}
FuzzerInjectionPoint(57);
gc(gc);
FuzzerInjectionPoint(58);
v29++;
FuzzerInjectionPoint(59);
class C90 {

}
FuzzerInjectionPoint(61);
C90.length = C90;
FuzzerInjectionPoint(62);
[0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308];
FuzzerInjectionPoint(63);
[-1000000.0];
FuzzerInjectionPoint(64);
function f95(a96, a97, a98) {
FuzzerInjectionPoint(65);
    a98 / a98;
FuzzerInjectionPoint(66);
    a98 / a98;
FuzzerInjectionPoint(67);
    const v101 = {};
FuzzerInjectionPoint(68);
    v101[2];
FuzzerInjectionPoint(69);
    !v101;
FuzzerInjectionPoint(70);
}
FuzzerInjectionPoint(71);
const v104 = f95(f95, C90, Math);
FuzzerInjectionPoint(72);
let v105;
FuzzerInjectionPoint(73);
try { v105 = v104(); } catch (e) {}
FuzzerInjectionPoint(74);
v105 ?? v105;
FuzzerInjectionPoint(75);
f95();
FuzzerInjectionPoint(76);
%OptimizeMaglevOnNextCall(f95);
FuzzerInjectionPoint(77);
f95();