
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    #o(a2) {
FuzzerInjectionPoint(3);
        for (let v3 = 0; v3 < 32; v3++) {
FuzzerInjectionPoint(4);
            "p" + v3;
FuzzerInjectionPoint(5);
        }
FuzzerInjectionPoint(6);
    }

}
FuzzerInjectionPoint(8);
const v6 = new C0();
FuzzerInjectionPoint(9);
v6[9] = v6;
FuzzerInjectionPoint(10);
new C0();
FuzzerInjectionPoint(11);
C0[9];
FuzzerInjectionPoint(12);
try { new Set(); } catch (e) {}
FuzzerInjectionPoint(13);
const v11 = [-195.9747112704382,NaN,639.4777101822372,-0.0,0.02378792146182207];
FuzzerInjectionPoint(14);
new Int16Array(1655);
FuzzerInjectionPoint(15);
BigUint64Array[183];
FuzzerInjectionPoint(16);
function f20() {
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
function f21() {
FuzzerInjectionPoint(19);
    return f20;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
[f20];
FuzzerInjectionPoint(22);
const v23 = [f20,f20];
FuzzerInjectionPoint(23);
class C24 extends f21 {

    2588481671;

}
FuzzerInjectionPoint(26);
Math.asin();
FuzzerInjectionPoint(27);
new C24();
FuzzerInjectionPoint(28);
C24.arguments = C24;
FuzzerInjectionPoint(29);
new C24();
FuzzerInjectionPoint(30);
try { new Int8Array(v23, BigUint64Array, BigUint64Array); } catch (e) {}
FuzzerInjectionPoint(31);
new Int8Array();
FuzzerInjectionPoint(32);
Uint32Array.from(v11);
FuzzerInjectionPoint(33);
const v38 = new Uint32Array(3127);
FuzzerInjectionPoint(34);
BigInt64Array.name;
FuzzerInjectionPoint(35);
const v42 = new BigInt64Array(2455);
FuzzerInjectionPoint(36);
function f43() {
FuzzerInjectionPoint(37);
    return v38;
FuzzerInjectionPoint(38);
}
FuzzerInjectionPoint(39);
function f44(a45, a46, a47, a48) {
FuzzerInjectionPoint(40);
    const v49 = {};
FuzzerInjectionPoint(41);
}
FuzzerInjectionPoint(42);
f44(256, 256, v42);
FuzzerInjectionPoint(43);
f44 / f44;
FuzzerInjectionPoint(44);
f43();
FuzzerInjectionPoint(45);
const v53 = f43();
FuzzerInjectionPoint(46);
try { v53.reduceRight(); } catch (e) {}
FuzzerInjectionPoint(47);
f43();
FuzzerInjectionPoint(48);
%OptimizeMaglevOnNextCall(f43);
FuzzerInjectionPoint(49);
f43();