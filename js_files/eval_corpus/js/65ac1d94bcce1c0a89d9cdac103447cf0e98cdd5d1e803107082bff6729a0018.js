
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = [];
FuzzerInjectionPoint(2);
[];
FuzzerInjectionPoint(3);
const v5 = [];
FuzzerInjectionPoint(4);
new Float32Array();
FuzzerInjectionPoint(5);
Uint8Array[0] = v5;
FuzzerInjectionPoint(6);
try { new Uint8Array(); } catch (e) {}
FuzzerInjectionPoint(7);
const v13 = new Uint8Array();
FuzzerInjectionPoint(8);
try { v13.toString(); } catch (e) {}
FuzzerInjectionPoint(9);
new Uint8ClampedArray();
FuzzerInjectionPoint(10);
Int16Array.d = v13;
FuzzerInjectionPoint(11);
Int16Array.d = Int16Array;
FuzzerInjectionPoint(12);
const v21 = new Int16Array();
FuzzerInjectionPoint(13);
function f22() {
FuzzerInjectionPoint(14);
    %VerifyType(v3);
FuzzerInjectionPoint(15);
    return v21;
FuzzerInjectionPoint(16);
    return v3;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
v21.valueOf = f22;
FuzzerInjectionPoint(19);
v21[2] = v21;
FuzzerInjectionPoint(20);
try { new Int8Array(); } catch (e) {}
FuzzerInjectionPoint(21);
Int8Array.d = Int8Array;
FuzzerInjectionPoint(22);
const v26 = new Int8Array();
FuzzerInjectionPoint(23);
const v27 = v26.findLastIndex;
FuzzerInjectionPoint(24);
v27.name = v27;
FuzzerInjectionPoint(25);
let v28;
FuzzerInjectionPoint(26);
try { v28 = new v27(); } catch (e) {}
FuzzerInjectionPoint(27);
v28 ?? v28;
FuzzerInjectionPoint(28);
const v30 = v26[80];
FuzzerInjectionPoint(29);
v30 | v30;
FuzzerInjectionPoint(30);
function f32() {
FuzzerInjectionPoint(31);
    const v33 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(32);
    const v34 = v33.keys();
FuzzerInjectionPoint(33);
    v34.return = v34;
FuzzerInjectionPoint(34);
    try { v34.next(); } catch (e) {}
FuzzerInjectionPoint(35);
    try { v34.reduce(); } catch (e) {}
FuzzerInjectionPoint(36);
    for (let v37 = 0; v37 < 5; v37++) {
FuzzerInjectionPoint(37);
        v37 !== v37;
FuzzerInjectionPoint(38);
        const v39 = v33[v37];
FuzzerInjectionPoint(39);
        v39 >>> v39;
FuzzerInjectionPoint(40);
        const v41 = v39 >>> v39;
FuzzerInjectionPoint(41);
        v41 >> v41;
FuzzerInjectionPoint(42);
        const v43 = v41 == v41;
FuzzerInjectionPoint(43);
        v43 || v43;
FuzzerInjectionPoint(44);
        const v45 = !v43;
FuzzerInjectionPoint(45);
        v45 && v45;
FuzzerInjectionPoint(46);
        const v47 = v39 != v39;
FuzzerInjectionPoint(47);
        v47 || v47;
FuzzerInjectionPoint(48);
        const v49 = v47 || v47;
FuzzerInjectionPoint(49);
        v49 || v49;
FuzzerInjectionPoint(50);
        const v51 = v49 && v49;
FuzzerInjectionPoint(51);
        v51 && v51;
FuzzerInjectionPoint(52);
        v51 || v51;
FuzzerInjectionPoint(53);
        v49 && v49;
FuzzerInjectionPoint(54);
    }
FuzzerInjectionPoint(55);
    return v33;
FuzzerInjectionPoint(56);
}
FuzzerInjectionPoint(57);
const v55 = f32();
FuzzerInjectionPoint(58);
v55[5] = v55;
FuzzerInjectionPoint(59);
f32();
FuzzerInjectionPoint(60);
%OptimizeMaglevOnNextCall(f32);
FuzzerInjectionPoint(61);
f32();
FuzzerInjectionPoint(62);