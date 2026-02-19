
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.d = -17905;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
new F0();
FuzzerInjectionPoint(6);
const v4 = new F0();
FuzzerInjectionPoint(7);
const t6 = v4.constructor;
FuzzerInjectionPoint(8);
new t6();
FuzzerInjectionPoint(9);
("a").isWellFormed();
FuzzerInjectionPoint(10);
const v11 = ("a").replaceAll();
FuzzerInjectionPoint(11);
try { v11.localeCompare("string"); } catch (e) {}
FuzzerInjectionPoint(12);
let v14 = 2147483649;
FuzzerInjectionPoint(13);
v14++;
FuzzerInjectionPoint(14);
const v17 = {};
FuzzerInjectionPoint(15);
function f18(a19, a20) {
FuzzerInjectionPoint(16);
    return a19;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
f18.caller = f18;
FuzzerInjectionPoint(19);
-256 + -256;
FuzzerInjectionPoint(20);
function f24() {
FuzzerInjectionPoint(21);
    let v25 = -4294967295;
FuzzerInjectionPoint(22);
    v25--;
FuzzerInjectionPoint(23);
    try { Uint8Array("a", "a", v25); } catch (e) {}
FuzzerInjectionPoint(24);
    try { Uint8Array(F0, Uint8Array, F0); } catch (e) {}
FuzzerInjectionPoint(25);
    const v30 = new Uint8Array(2371, v25, -256);
FuzzerInjectionPoint(26);
    v30.reverse();
FuzzerInjectionPoint(27);
    Array.isArray(f18);
FuzzerInjectionPoint(28);
    return -256;
FuzzerInjectionPoint(29);
}
FuzzerInjectionPoint(30);
let v34 = f24();
FuzzerInjectionPoint(31);
v34--;
FuzzerInjectionPoint(32);
f24();
FuzzerInjectionPoint(33);
%OptimizeMaglevOnNextCall(f24);
FuzzerInjectionPoint(34);
const v37 = f24();
FuzzerInjectionPoint(35);
v37 + v37;
FuzzerInjectionPoint(36);
v37 + v37;
FuzzerInjectionPoint(37);