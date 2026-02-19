
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Float32Array(16);
FuzzerInjectionPoint(2);
const v4 = 7 >>> 7;
FuzzerInjectionPoint(3);
v4 >> v4;
FuzzerInjectionPoint(4);
Int16Array.b = Int16Array;
FuzzerInjectionPoint(5);
Int16Array.d = Int16Array;
FuzzerInjectionPoint(6);
const v7 = new Int16Array(7);
FuzzerInjectionPoint(7);
v7[2] = v7;
FuzzerInjectionPoint(8);
Int8Array.d = Int8Array;
FuzzerInjectionPoint(9);
const v10 = new Int8Array(255);
FuzzerInjectionPoint(10);
const v11 = v10?.findLastIndex;
FuzzerInjectionPoint(11);
let v12;
FuzzerInjectionPoint(12);
try { v12 = new v11(7); } catch (e) {}
FuzzerInjectionPoint(13);
v12 ?? v12;
FuzzerInjectionPoint(14);
const v14 = v10[80];
FuzzerInjectionPoint(15);
-v14;
FuzzerInjectionPoint(16);
let v16 = v14 | v14;
FuzzerInjectionPoint(17);
v16--;
FuzzerInjectionPoint(18);
const v18 = [-653780.6925575812,1000.0];
FuzzerInjectionPoint(19);
try { v18.toString(); } catch (e) {}
FuzzerInjectionPoint(20);
let v20;
FuzzerInjectionPoint(21);
try { v20 = v18.toString(); } catch (e) {}
FuzzerInjectionPoint(22);
try { v20.italics(); } catch (e) {}
FuzzerInjectionPoint(23);
[-2.2250738585072014e-308,-1000000.0,2.2250738585072014e-308,2.220446049250313e-16,1000000000000.0,-809686.5174312326,-8.645669820806659e+307,2.220446049250313e-16,-1000000.0];
FuzzerInjectionPoint(24);
[-1000.0,-5.789468197913551e+307,-2.220446049250313e-16];
FuzzerInjectionPoint(25);
function f24() {
FuzzerInjectionPoint(26);
    const v25 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(27);
    let v26;
FuzzerInjectionPoint(28);
    try { v26 = v25.keys(); } catch (e) {}
FuzzerInjectionPoint(29);
    try { v26.next(); } catch (e) {}
FuzzerInjectionPoint(30);
    try { v26.reduce(v10); } catch (e) {}
FuzzerInjectionPoint(31);
    for (let v29 = 0; v29 < 5; v29++) {
FuzzerInjectionPoint(32);
        const v30 = v25[v29];
FuzzerInjectionPoint(33);
        v30 >>> v30;
FuzzerInjectionPoint(34);
        const v32 = v30 >>> v30;
FuzzerInjectionPoint(35);
        v32 << v32;
FuzzerInjectionPoint(36);
        !(!(v32 == v32));
FuzzerInjectionPoint(37);
        v30 ^ v30;
FuzzerInjectionPoint(38);
        const v38 = v30 != v30;
FuzzerInjectionPoint(39);
        !(v38 || v38);
FuzzerInjectionPoint(40);
        const v41 = v38 || v38;
FuzzerInjectionPoint(41);
        const v42 = v41 && v41;
FuzzerInjectionPoint(42);
        v42 && v42;
FuzzerInjectionPoint(43);
        const v44 = v42 || v42;
FuzzerInjectionPoint(44);
        v44 || v44;
FuzzerInjectionPoint(45);
        const v46 = v41 && v41;
FuzzerInjectionPoint(46);
        !(v46 || v46);
FuzzerInjectionPoint(47);
    }
FuzzerInjectionPoint(48);
    return v25;
FuzzerInjectionPoint(49);
}
FuzzerInjectionPoint(50);
f24.a = f24;
FuzzerInjectionPoint(51);
const v49 = f24();
FuzzerInjectionPoint(52);
v49[5] = v49;
FuzzerInjectionPoint(53);
f24();
FuzzerInjectionPoint(54);
%OptimizeMaglevOnNextCall(f24);
FuzzerInjectionPoint(55);
f24();
FuzzerInjectionPoint(56);