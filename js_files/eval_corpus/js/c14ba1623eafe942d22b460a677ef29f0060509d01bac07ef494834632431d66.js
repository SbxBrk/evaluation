
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Int8Array(64);
FuzzerInjectionPoint(2);
new Uint16Array(3378);
FuzzerInjectionPoint(3);
gc();
FuzzerInjectionPoint(4);
gc({ execution: "sync", type: "minor" });
FuzzerInjectionPoint(5);
const v15 = new Uint8ClampedArray(1000);
FuzzerInjectionPoint(6);
new Array(9);
FuzzerInjectionPoint(7);
new Int32Array(1000);
FuzzerInjectionPoint(8);
new Int8Array(3);
FuzzerInjectionPoint(9);
new Int8Array(10);
FuzzerInjectionPoint(10);
const v32 = new Uint16Array(1024);
FuzzerInjectionPoint(11);
new Int8Array(1000, 3378, 64);
FuzzerInjectionPoint(12);
/CFa|b/udsg;
FuzzerInjectionPoint(13);
/\ud808\udf45*\1\2(a(?:\1(b\1\2))\2)\1+/dvgi;
FuzzerInjectionPoint(14);
/l[\ca]+/udsy;
FuzzerInjectionPoint(15);
"minor" << v15;
FuzzerInjectionPoint(16);
class C41 {

}
FuzzerInjectionPoint(18);
function F42(a44, a45) {
FuzzerInjectionPoint(19);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(20);
    a44.length;
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
new F42(C41);
FuzzerInjectionPoint(23);
const v48 = new F42("string");
FuzzerInjectionPoint(24);
const t23 = v48.constructor;
FuzzerInjectionPoint(25);
new t23(Uint8Array);
FuzzerInjectionPoint(26);
const v51 = new F42("-5");
FuzzerInjectionPoint(27);
const t26 = v51.constructor;
FuzzerInjectionPoint(28);
new t26(v51);
FuzzerInjectionPoint(29);
const t28 = v51.constructor;
FuzzerInjectionPoint(30);
new t28(1000);
FuzzerInjectionPoint(31);
const v58 = Array(122);
FuzzerInjectionPoint(32);
v58.fill(v32);
FuzzerInjectionPoint(33);
const v60 = [-1000000000000.0,2.0,-1e-15,-5.0050640670918645];
FuzzerInjectionPoint(34);
const v61 = { [v58]: v60 };