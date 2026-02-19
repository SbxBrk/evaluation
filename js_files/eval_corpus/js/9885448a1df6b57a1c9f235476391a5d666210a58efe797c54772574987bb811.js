
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.c = 0;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
let v3 = "-6492";
FuzzerInjectionPoint(6);
[,v3,F0] = v3;
FuzzerInjectionPoint(7);
F0 += F0;
FuzzerInjectionPoint(8);
v3.toString = F0;
FuzzerInjectionPoint(9);
F0[7] = F0;
FuzzerInjectionPoint(10);
function F7(a9, a10) {
FuzzerInjectionPoint(11);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(12);
    this.g = a10;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
try { F7.apply(F0, F7); } catch (e) {}
FuzzerInjectionPoint(15);
const v12 = new F7("toString", F7);
FuzzerInjectionPoint(16);
try { v12.isPrototypeOf(v12); } catch (e) {}
FuzzerInjectionPoint(17);
async function* f14(a15, a16) {
FuzzerInjectionPoint(18);
    return a15;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
f14();
FuzzerInjectionPoint(21);
const v18 = new F7("getInt8", F0);
FuzzerInjectionPoint(22);
const v19 = new F7(v3, v18);
FuzzerInjectionPoint(23);
v19.g;
FuzzerInjectionPoint(24);
function F21() {
FuzzerInjectionPoint(25);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(26);
}
FuzzerInjectionPoint(27);
const v23 = new F21();
FuzzerInjectionPoint(28);
const v24 = v23?.constructor;
FuzzerInjectionPoint(29);
try { new v24(); } catch (e) {}
FuzzerInjectionPoint(30);
class C26 {

    static {
FuzzerInjectionPoint(32);
        try { this.apply(F0, v3); } catch (e) {}
FuzzerInjectionPoint(33);
        delete F21.a;
FuzzerInjectionPoint(34);
        try {
FuzzerInjectionPoint(35);
        } catch(e30) {
FuzzerInjectionPoint(36);
        }
FuzzerInjectionPoint(37);
    }

}
FuzzerInjectionPoint(39);
[];
FuzzerInjectionPoint(40);
C26.d = C26;
FuzzerInjectionPoint(41);
const v34 = C26.constructor;
FuzzerInjectionPoint(42);
try { v34.prototype(); } catch (e) {}
FuzzerInjectionPoint(43);
C26[1] = C26;
FuzzerInjectionPoint(44);
("d")[0];
FuzzerInjectionPoint(45);
class C39 {

}
FuzzerInjectionPoint(47);
C39.d = C39;
FuzzerInjectionPoint(48);
class C40 extends C39 {

    static ["d"];

}
FuzzerInjectionPoint(51);
Symbol.iterator;
FuzzerInjectionPoint(52);
function f43(a44, a45) {
FuzzerInjectionPoint(53);
    const v47 = ({ ...a44, e: C40, [a44]: C39 }).e;
FuzzerInjectionPoint(54);
    let v48;
FuzzerInjectionPoint(55);
    try { v48 = new v47(); } catch (e) {}
FuzzerInjectionPoint(56);
    const v49 = v48?.constructor;
FuzzerInjectionPoint(57);
    try { v49(); } catch (e) {}
FuzzerInjectionPoint(58);
}
FuzzerInjectionPoint(59);
const v53 = new WeakMap();
FuzzerInjectionPoint(60);
v53.length = -2147483648n;
FuzzerInjectionPoint(61);
/SnLa.Aa(?!bbb|bb)c*/dvgiy;
FuzzerInjectionPoint(62);
class C56 {

}
FuzzerInjectionPoint(64);
try { C56.keyFor(); } catch (e) {}
FuzzerInjectionPoint(65);
gc({ execution: "async", type: "minor" });
FuzzerInjectionPoint(66);
function f63() {
FuzzerInjectionPoint(67);
    function f64() {
FuzzerInjectionPoint(68);
    }
FuzzerInjectionPoint(69);
}
FuzzerInjectionPoint(70);
f63();
FuzzerInjectionPoint(71);
%OptimizeMaglevOnNextCall(f63);
FuzzerInjectionPoint(72);
f63();
FuzzerInjectionPoint(73);
f43();
FuzzerInjectionPoint(74);
f43(C40);
FuzzerInjectionPoint(75);
f43(C39);
FuzzerInjectionPoint(76);
%OptimizeMaglevOnNextCall(f43);
FuzzerInjectionPoint(77);
const v70 = f43();
FuzzerInjectionPoint(78);
v70 ?? v70;