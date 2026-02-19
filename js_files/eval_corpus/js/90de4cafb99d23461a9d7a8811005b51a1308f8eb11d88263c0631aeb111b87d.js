
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 7;
FuzzerInjectionPoint(2);
gc();
FuzzerInjectionPoint(3);
function f4(a5, a6, a7) {
FuzzerInjectionPoint(4);
    return a5;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f4(f4, f4, f4);
FuzzerInjectionPoint(7);
const v14 = Math.log();
FuzzerInjectionPoint(8);
++v0;
FuzzerInjectionPoint(9);
let v18;
FuzzerInjectionPoint(10);
try { v18 = v0(v14); } catch (e) {}
FuzzerInjectionPoint(11);
const v23 = v18--;
FuzzerInjectionPoint(12);
10 || -337315925;
FuzzerInjectionPoint(13);
Math.atanh();
FuzzerInjectionPoint(14);
v23 - v18;
FuzzerInjectionPoint(15);
const v27 = /\8PKa$foo(?<!bar)baz/mgi;
FuzzerInjectionPoint(16);
/\bBa\Bb+/usgi;
FuzzerInjectionPoint(17);
const v35 = new Uint8ClampedArray();
FuzzerInjectionPoint(18);
v27.multiline;
FuzzerInjectionPoint(19);
class C41 {

    constructor(a43, a44) {
FuzzerInjectionPoint(21);
        this[16] = this;
FuzzerInjectionPoint(22);
        this.length = this;
FuzzerInjectionPoint(23);
        ([0.9987684019330763,this,a44])[2];
FuzzerInjectionPoint(24);
        [a44,a43];
FuzzerInjectionPoint(25);
        ([a44]).with(this, this);
FuzzerInjectionPoint(26);
    }

    static 5 = 0.9987684019330763;

    static g = "asyncIterator";

}
FuzzerInjectionPoint(30);
const v50 = new C41("asyncIterator");
FuzzerInjectionPoint(31);
const v51 = new C41();
FuzzerInjectionPoint(32);
let v52 = undefined;
FuzzerInjectionPoint(33);
v51[16] = v51;
FuzzerInjectionPoint(34);
v52 = { a: v51, f: v50, [v50]: C41 };
FuzzerInjectionPoint(35);
v52.f = v52;
FuzzerInjectionPoint(36);
for (const v55 of v35) {
FuzzerInjectionPoint(37);
    let v56 = BigInt64Array % 1;
FuzzerInjectionPoint(38);
    v56++;
FuzzerInjectionPoint(39);
    Float64Array();
FuzzerInjectionPoint(40);
    for (let v62 = 0; v62 < 5; v62++) {
FuzzerInjectionPoint(41);
    }
FuzzerInjectionPoint(42);
    function f64(a65) {
FuzzerInjectionPoint(43);
        a65.prototype = "eTr";
FuzzerInjectionPoint(44);
        const v66 = { __proto__: a65 };
FuzzerInjectionPoint(45);
        return a65;
FuzzerInjectionPoint(46);
    }
FuzzerInjectionPoint(47);
}
FuzzerInjectionPoint(48);
try { new Int8Array(16, v0, 9); } catch (e) {}
FuzzerInjectionPoint(49);
new Int8Array(9);
FuzzerInjectionPoint(50);
const v76 = {};
FuzzerInjectionPoint(51);
const v77 = new Uint16Array(2);
FuzzerInjectionPoint(52);
function f79() {
FuzzerInjectionPoint(53);
    for (const v80 of Uint16Array) {
FuzzerInjectionPoint(54);
    }
FuzzerInjectionPoint(55);
}
FuzzerInjectionPoint(56);
class C81 {

}
FuzzerInjectionPoint(58);
const v82 = C81?.constructor;
FuzzerInjectionPoint(59);
new Uint32Array(v18);
FuzzerInjectionPoint(60);
v77.__proto__ = C81;
FuzzerInjectionPoint(61);
try { new v82(); } catch (e) {}
FuzzerInjectionPoint(62);
class C86 {

    536870888 = C86;

}
FuzzerInjectionPoint(65);
[];
FuzzerInjectionPoint(66);
C81?.constructor;