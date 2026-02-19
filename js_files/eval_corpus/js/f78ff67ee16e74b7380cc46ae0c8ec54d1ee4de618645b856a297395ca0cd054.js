
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const t0 = "replace";
FuzzerInjectionPoint(2);
t0.length = 16;
FuzzerInjectionPoint(3);
const t2 = "replace";
FuzzerInjectionPoint(4);
t2.toString = "replace";
FuzzerInjectionPoint(5);
const t4 = "replace";
FuzzerInjectionPoint(6);
t4.length = 1;
FuzzerInjectionPoint(7);
class C5 {

    #m(a7) {
FuzzerInjectionPoint(9);
        const t8 = {};
FuzzerInjectionPoint(10);
        t8.h = -4294967297;
FuzzerInjectionPoint(11);
        const v9 = {};
FuzzerInjectionPoint(12);
        v9.h = -4294967297;
FuzzerInjectionPoint(13);
        v9.g = "replace";
FuzzerInjectionPoint(14);
        const v10 = {};
FuzzerInjectionPoint(15);
        v10.h = -4294967297;
FuzzerInjectionPoint(16);
        v10.g = "replace";
FuzzerInjectionPoint(17);
        v10.b = a7;
FuzzerInjectionPoint(18);
        const v11 = {};
FuzzerInjectionPoint(19);
        v11.h = -4294967297;
FuzzerInjectionPoint(20);
        v11.g = "replace";
FuzzerInjectionPoint(21);
        v11.d = "replace";
FuzzerInjectionPoint(22);
        return -4294967297;
FuzzerInjectionPoint(23);
    }

}
FuzzerInjectionPoint(25);
for (const v12 of "replace") {
FuzzerInjectionPoint(26);
}
FuzzerInjectionPoint(27);
const v16 = new C5();
FuzzerInjectionPoint(28);
const v17 = v16?.constructor;
FuzzerInjectionPoint(29);
try { new v17(); } catch (e) {}
FuzzerInjectionPoint(30);
new C5();
FuzzerInjectionPoint(31);
const v20 = new C5();
FuzzerInjectionPoint(32);
const v21 = v20?.constructor;
FuzzerInjectionPoint(33);
try { new v21(); } catch (e) {}
FuzzerInjectionPoint(34);
const v23 = [v16,v20,v20];
FuzzerInjectionPoint(35);
try { v23.at(v23); } catch (e) {}
FuzzerInjectionPoint(36);
[v20,7.703246518047579e+307,[v23]];
FuzzerInjectionPoint(37);
47576 == 47576;
FuzzerInjectionPoint(38);
0 / 0;
FuzzerInjectionPoint(39);
const t35 = 1893772524;
FuzzerInjectionPoint(40);
t35.g = Function = 0;
FuzzerInjectionPoint(41);
Function.c &&= Function;
FuzzerInjectionPoint(42);
let v38;
FuzzerInjectionPoint(43);
try {
FuzzerInjectionPoint(44);
const t0 = 0;
FuzzerInjectionPoint(45);
v38 = t0(0, 1893772524, Function, 1281337352);
FuzzerInjectionPoint(46);
} catch (e) {}
FuzzerInjectionPoint(47);
v38 ?? v38;
FuzzerInjectionPoint(48);
new Float32Array(0);
FuzzerInjectionPoint(49);
34 - 34;
FuzzerInjectionPoint(50);
const v44 = new BigUint64Array(34);
FuzzerInjectionPoint(51);
const v46 = 7 - 7;
FuzzerInjectionPoint(52);
let v48;
FuzzerInjectionPoint(53);
try { v48 = new Uint8ClampedArray(v44, 0, Uint8ClampedArray); } catch (e) {}
FuzzerInjectionPoint(54);
v48 ?? v48;
FuzzerInjectionPoint(55);
v38 /= v46;
FuzzerInjectionPoint(56);
Reflect.construct(BigUint64Array, [Reflect], Float32Array);
FuzzerInjectionPoint(57);
%VerifyType(1281337352);
FuzzerInjectionPoint(58);
const v53 = new Uint8ClampedArray(7);
FuzzerInjectionPoint(59);
v53[6];
FuzzerInjectionPoint(60);
function F55(a57) {
FuzzerInjectionPoint(61);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(62);
    try { this.hasOwnProperty(this); } catch (e) {}
FuzzerInjectionPoint(63);
}
FuzzerInjectionPoint(64);
class C59 extends F55 {

}
FuzzerInjectionPoint(66);
C59.prototype = C59;
FuzzerInjectionPoint(67);
try { new C59(); } catch (e) {}
FuzzerInjectionPoint(68);
const v62 = new Float32Array();
FuzzerInjectionPoint(69);
v62.BYTES_PER_ELEMENT = v62;
FuzzerInjectionPoint(70);
const v65 = new Uint8ClampedArray(4096);
FuzzerInjectionPoint(71);
v65[3249] = v65;
FuzzerInjectionPoint(72);
let v66 = -36123;
FuzzerInjectionPoint(73);
const v67 = v66++;
FuzzerInjectionPoint(74);
v67 >> v67;
FuzzerInjectionPoint(75);
v66 ??= 4096;