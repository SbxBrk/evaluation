
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    let v2 = "n";
FuzzerInjectionPoint(3);
    let v3;
FuzzerInjectionPoint(4);
    try { v3 = v2.link(); } catch (e) {}
FuzzerInjectionPoint(5);
    v3.isWellFormed();
FuzzerInjectionPoint(6);
    const v7 = {

        [55000](a6) {
FuzzerInjectionPoint(8);
            v2 &= v2;
FuzzerInjectionPoint(9);
        },

    };
FuzzerInjectionPoint(11);
    v7[55000] = v7;
FuzzerInjectionPoint(12);
    v7[55000] = v7;
FuzzerInjectionPoint(13);
    return v7;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
const v8 = f0();
FuzzerInjectionPoint(16);
const v9 = f0();
FuzzerInjectionPoint(17);
const v10 = f0();
FuzzerInjectionPoint(18);
v10.d = v10;
FuzzerInjectionPoint(19);
const v11 = [v9];
FuzzerInjectionPoint(20);
const v12 = v11.unshift(f0);
FuzzerInjectionPoint(21);
v12 ^ v12;
FuzzerInjectionPoint(22);
let v14;
FuzzerInjectionPoint(23);
try { v14 = v11.reduceRight(); } catch (e) {}
FuzzerInjectionPoint(24);
const v15 = v14 ?? v14;
FuzzerInjectionPoint(25);
v15 ?? v15;
FuzzerInjectionPoint(26);
const v17 = [v11];
FuzzerInjectionPoint(27);
const v18 = [];
FuzzerInjectionPoint(28);
v18[2] = v18;
FuzzerInjectionPoint(29);
let v19 = -5.771959226483423;
FuzzerInjectionPoint(30);
-(v19--);
FuzzerInjectionPoint(31);
let v23 = 0.6999560135022361;
FuzzerInjectionPoint(32);
v23++;
FuzzerInjectionPoint(33);
const v26 = new Set();
FuzzerInjectionPoint(34);
try { v26.clear(); } catch (e) {}
FuzzerInjectionPoint(35);
const v28 = v26.values();
FuzzerInjectionPoint(36);
function f29() {
FuzzerInjectionPoint(37);
}
FuzzerInjectionPoint(38);
f29.prototype = f29;
FuzzerInjectionPoint(39);
class C30 extends f29 {

}
FuzzerInjectionPoint(41);
const v31 = new C30();
FuzzerInjectionPoint(42);
v31[2588481671] = v31;
FuzzerInjectionPoint(43);
3127 | 3127;
FuzzerInjectionPoint(44);
const v37 = new Uint32Array(3127);
FuzzerInjectionPoint(45);
v37.copyWithin(v8, v28);
FuzzerInjectionPoint(46);
const v41 = new BigInt64Array();
FuzzerInjectionPoint(47);
v41[127];
FuzzerInjectionPoint(48);
function f43() {
FuzzerInjectionPoint(49);
    return v37;
FuzzerInjectionPoint(50);
}
FuzzerInjectionPoint(51);
const v44 = f43.length;
FuzzerInjectionPoint(52);
v44 % v44;
FuzzerInjectionPoint(53);
function f46(a47, a48, a49, a50) {
FuzzerInjectionPoint(54);
    a49[1302];
FuzzerInjectionPoint(55);
    a50[69] = a50;
FuzzerInjectionPoint(56);
}
FuzzerInjectionPoint(57);
f46.caller;
FuzzerInjectionPoint(58);
let v53 = f46(256, 256, v41, v37);
FuzzerInjectionPoint(59);
const v54 = f46(3127, 256, f46, 2455);
FuzzerInjectionPoint(60);
const v55 = v54 / v54;
FuzzerInjectionPoint(61);
v55 - v55;
FuzzerInjectionPoint(62);
const v57 = f43();
FuzzerInjectionPoint(63);
const v58 = f43();
FuzzerInjectionPoint(64);
let v59;
FuzzerInjectionPoint(65);
try { v59 = v58.subarray(v19, v19); } catch (e) {}
FuzzerInjectionPoint(66);
try { v59.reduceRight(); } catch (e) {}
FuzzerInjectionPoint(67);
const v61 = f43();
FuzzerInjectionPoint(68);
%OptimizeMaglevOnNextCall(f43);
FuzzerInjectionPoint(69);
let v62 = f43();
FuzzerInjectionPoint(70);
[v53,v62,...BigInt64Array] = v57;
FuzzerInjectionPoint(71);
new Uint32Array(v61);
FuzzerInjectionPoint(72);
const v65 = Date?.constructor;
FuzzerInjectionPoint(73);
try { v65(v17); } catch (e) {}