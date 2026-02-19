
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.d = 65536;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
new F0();
FuzzerInjectionPoint(6);
new F0();
FuzzerInjectionPoint(7);
const v5 = /t*/dvy;
FuzzerInjectionPoint(8);
const v6 = /nZm\P{sc=Greek}/msgi;
FuzzerInjectionPoint(9);
[/GU/musgi];
FuzzerInjectionPoint(10);
[v6,[F0]];
FuzzerInjectionPoint(11);
[-15837];
FuzzerInjectionPoint(12);
[-2147483648];
FuzzerInjectionPoint(13);
[1655498918,1020833357,58719,1000,-4294967297,10,-536870912,268435441,3,-9007199254740991];
FuzzerInjectionPoint(14);
Set.__lookupSetter__;
FuzzerInjectionPoint(15);
new Set();
FuzzerInjectionPoint(16);
try { new WeakSet(); } catch (e) {}
FuzzerInjectionPoint(17);
const v19 = new WeakSet();
FuzzerInjectionPoint(18);
3.0 - 3.0;
FuzzerInjectionPoint(19);
1.6499605802751037e+308 * 1.6499605802751037e+308;
FuzzerInjectionPoint(20);
function f25(a26, a27, a28) {
FuzzerInjectionPoint(21);
    return f25;
FuzzerInjectionPoint(22);
}
FuzzerInjectionPoint(23);
class C33 {

}
FuzzerInjectionPoint(25);
class C34 extends C33 {

}
FuzzerInjectionPoint(27);
let v35 = new WebAssembly.Memory({ initial: 0, maximum: 38568, address: 'i32' });
FuzzerInjectionPoint(28);
const v38 = 1000 < v19 ? 1000 : v19;
FuzzerInjectionPoint(29);
const v41 = new Map();
FuzzerInjectionPoint(30);
class C42 extends Map {

    #p(a44) {
FuzzerInjectionPoint(32);
        for (const v45 of a44) {
FuzzerInjectionPoint(33);
        }
FuzzerInjectionPoint(34);
    }

    static {
FuzzerInjectionPoint(36);
        let v50;
FuzzerInjectionPoint(37);
        try { v50 = v41(); } catch (e) {}
FuzzerInjectionPoint(38);
        v50 ?? v50;
FuzzerInjectionPoint(39);
        delete v35[0];
FuzzerInjectionPoint(40);
        var f = this;
FuzzerInjectionPoint(41);
        v5.source;
FuzzerInjectionPoint(42);
        f25(/PW\1\2(a(?:\1(b\1\2))\2)\1/mv, 21994, C34);
FuzzerInjectionPoint(43);
        const v60 = { execution: "async" };
FuzzerInjectionPoint(44);
        v60.f = v60;
FuzzerInjectionPoint(45);
        gc(v60);
FuzzerInjectionPoint(46);
    }

}
FuzzerInjectionPoint(48);
new Uint8Array(129);
FuzzerInjectionPoint(49);
/\P{gc=Decimal_Number}abc|def|ghixabc?/mvsy;
FuzzerInjectionPoint(50);
function f69() {
FuzzerInjectionPoint(51);
}
FuzzerInjectionPoint(52);
new Uint32Array(3127);
FuzzerInjectionPoint(53);
Date();
FuzzerInjectionPoint(54);
function f78(a79) {
FuzzerInjectionPoint(55);
    a79.dotAll = a79;
FuzzerInjectionPoint(56);
    const v80 = {};
FuzzerInjectionPoint(57);
}
FuzzerInjectionPoint(58);
try { f78(Date); } catch (e) {}
FuzzerInjectionPoint(59);
for (let i = 0; i < 25; i++) {
FuzzerInjectionPoint(60);
    let v82 = 2;
FuzzerInjectionPoint(61);
    v82++;
FuzzerInjectionPoint(62);
    0 >= v82;
FuzzerInjectionPoint(63);
    v38 % Uint8Array;
FuzzerInjectionPoint(64);
}