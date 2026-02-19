
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new WeakMap();
FuzzerInjectionPoint(2);
new Uint8ClampedArray();
FuzzerInjectionPoint(3);
new WeakMap();
FuzzerInjectionPoint(4);
function f9() {
FuzzerInjectionPoint(5);
    Symbol.dispose;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
%OptimizeMaglevOnNextCall(f9);
FuzzerInjectionPoint(8);
new Uint32Array();
FuzzerInjectionPoint(9);
try { Date.setTime(); } catch (e) {}
FuzzerInjectionPoint(10);
/Ga$abc+/vgy.unicodeSets;
FuzzerInjectionPoint(11);
[2.2250738585072014e-308,-516551.3212629602,-2.7544129617076045,939.5692224186082];
FuzzerInjectionPoint(12);
class C22 {

}
FuzzerInjectionPoint(14);
new C22();
FuzzerInjectionPoint(15);
const v24 = `
FuzzerInjectionPoint(16);
    function f25() {
FuzzerInjectionPoint(17);
        return f25;
FuzzerInjectionPoint(18);
    }
FuzzerInjectionPoint(19);
    f25();
FuzzerInjectionPoint(20);
    const v28 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(21);
    class C29 extends Set {
FuzzerInjectionPoint(22);
        [v28] = v28;
FuzzerInjectionPoint(23);
    }
FuzzerInjectionPoint(24);
`;
FuzzerInjectionPoint(25);
new Float64Array();
FuzzerInjectionPoint(26);
new Set();
FuzzerInjectionPoint(27);
const t26 = 1893772524;
FuzzerInjectionPoint(28);
t26.g = Function;
FuzzerInjectionPoint(29);
([4,-61572,9,1957989437,1073741824,128,-2])[15];
FuzzerInjectionPoint(30);
new BigUint64Array(34, 34, Float32Array);
FuzzerInjectionPoint(31);
7 - 7;
FuzzerInjectionPoint(32);
try { Reflect.some(); } catch (e) {}
FuzzerInjectionPoint(33);
const v49 = %WasmArray();
FuzzerInjectionPoint(34);
new Uint8ClampedArray(7);
FuzzerInjectionPoint(35);
function F52(a54) {
FuzzerInjectionPoint(36);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(37);
    this.constructor;
FuzzerInjectionPoint(38);
}
FuzzerInjectionPoint(39);
class C56 extends F52 {

}
FuzzerInjectionPoint(41);
[4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(42);
for (let v58 = 0; v58 < 5; v58++) {
FuzzerInjectionPoint(43);
    v58++;
FuzzerInjectionPoint(44);
    function f60() {
FuzzerInjectionPoint(45);
    }
FuzzerInjectionPoint(46);
    v58++;
FuzzerInjectionPoint(47);
}
FuzzerInjectionPoint(48);
const v63 = new Float32Array();
FuzzerInjectionPoint(49);
const v68 = new Uint8ClampedArray();
FuzzerInjectionPoint(50);
new Float32Array(F52, ...v68, 4096, C56, ...v63);