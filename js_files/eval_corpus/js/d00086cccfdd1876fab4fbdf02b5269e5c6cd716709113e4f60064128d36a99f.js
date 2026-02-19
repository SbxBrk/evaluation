
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v4 = [-1000000.0,-4.0,0.9243994104181649,-4.0,[-1000000.0,-1000000.0,0.9243994104181649,0.9243994104181649]];
FuzzerInjectionPoint(2);
class C5 {

    static #e;

}
FuzzerInjectionPoint(5);
const v6 = new C5();
FuzzerInjectionPoint(6);
const t5 = v6.constructor;
FuzzerInjectionPoint(7);
new t5();
FuzzerInjectionPoint(8);
const v9 = new C5();
FuzzerInjectionPoint(9);
let v12 = 4;
FuzzerInjectionPoint(10);
let v13 = 0.8633398659162763;
FuzzerInjectionPoint(11);
Math.sign(v12);
FuzzerInjectionPoint(12);
const v15 = Math.log1p(v12);
FuzzerInjectionPoint(13);
v13--;
FuzzerInjectionPoint(14);
++v4;
FuzzerInjectionPoint(15);
const v18 = v13++;
FuzzerInjectionPoint(16);
v18 / v18;
FuzzerInjectionPoint(17);
new Set();
FuzzerInjectionPoint(18);
function f24() {
FuzzerInjectionPoint(19);
    try { Int32Array.apply(v12, v12); } catch (e) {}
FuzzerInjectionPoint(20);
    function f27() {
FuzzerInjectionPoint(21);
        const v32 = new ArrayBuffer(211, { maxByteLength: 1024 });
FuzzerInjectionPoint(22);
        const v34 = new Uint32Array(v32);
FuzzerInjectionPoint(23);
        v34[22];
FuzzerInjectionPoint(24);
        const v36 = [536870912,4];
FuzzerInjectionPoint(25);
        try { Math.sign(f27); } catch (e) {}
FuzzerInjectionPoint(26);
        Math.exp(Int32Array);
FuzzerInjectionPoint(27);
        Math.log2(v36);
FuzzerInjectionPoint(28);
        return f27;
FuzzerInjectionPoint(29);
    }
FuzzerInjectionPoint(30);
    f27();
FuzzerInjectionPoint(31);
    f27();
FuzzerInjectionPoint(32);
    %OptimizeMaglevOnNextCall(f27);
FuzzerInjectionPoint(33);
    f27();
FuzzerInjectionPoint(34);
    return f24;
FuzzerInjectionPoint(35);
}
FuzzerInjectionPoint(36);
const v44 = f24?.apply;
FuzzerInjectionPoint(37);
try { v44(C5, -1000000.0); } catch (e) {}
FuzzerInjectionPoint(38);
const v46 = f24();
FuzzerInjectionPoint(39);
v46.length;
FuzzerInjectionPoint(40);
const v48 = f24();
FuzzerInjectionPoint(41);
v48.arguments = v48;
FuzzerInjectionPoint(42);
Set.g = Set;
FuzzerInjectionPoint(43);
const v50 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(44);
let v51 = 0;
FuzzerInjectionPoint(45);
!(v51 < 2);
FuzzerInjectionPoint(46);
Object.defineProperty(v9, "a", { writable: true, enumerable: true, value: C5 });
FuzzerInjectionPoint(47);
v12 = v15;
FuzzerInjectionPoint(48);
v51++;
FuzzerInjectionPoint(49);
function f56(a57, a58) {
FuzzerInjectionPoint(50);
    a57 ?? a57;
FuzzerInjectionPoint(51);
    a58 ?? a58;
FuzzerInjectionPoint(52);
    %OptimizeFunctionOnNextCall(v46);
FuzzerInjectionPoint(53);
    v46();
FuzzerInjectionPoint(54);
}
FuzzerInjectionPoint(55);
v50.toString = f56;
FuzzerInjectionPoint(56);
class C62 extends Set {

    [v50] = v50;

}