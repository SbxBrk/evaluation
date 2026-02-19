
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
7 >>> 7;
FuzzerInjectionPoint(2);
Int16Array.d = Int16Array;
FuzzerInjectionPoint(3);
const v5 = new Int16Array();
FuzzerInjectionPoint(4);
v5[2] = v5;
FuzzerInjectionPoint(5);
Int8Array.d = Int8Array;
FuzzerInjectionPoint(6);
const v8 = new Int8Array();
FuzzerInjectionPoint(7);
const v9 = v8.findLastIndex;
FuzzerInjectionPoint(8);
try { new v9(); } catch (e) {}
FuzzerInjectionPoint(9);
const v11 = v8[80];
FuzzerInjectionPoint(10);
v11 | v11;
FuzzerInjectionPoint(11);
function f13() {
FuzzerInjectionPoint(12);
    const v14 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(13);
    const v15 = v14.keys();
FuzzerInjectionPoint(14);
    try { v15.reduce(); } catch (e) {}
FuzzerInjectionPoint(15);
    for (let v17 = 0; v17 < 5; v17++) {
FuzzerInjectionPoint(16);
        const v18 = v14[v17];
FuzzerInjectionPoint(17);
        v18 >>> v18;
FuzzerInjectionPoint(18);
        const v20 = v18 >>> v18;
FuzzerInjectionPoint(19);
        !(v20 == v20);
FuzzerInjectionPoint(20);
        const v23 = v18 != v18;
FuzzerInjectionPoint(21);
        !(v23 || v23);
FuzzerInjectionPoint(22);
        const v26 = v23 || v23;
FuzzerInjectionPoint(23);
        const v27 = v26 && v26;
FuzzerInjectionPoint(24);
        v27 || v27;
FuzzerInjectionPoint(25);
        const v29 = v26 && v26;
FuzzerInjectionPoint(26);
        v29 || v29;
FuzzerInjectionPoint(27);
    }
FuzzerInjectionPoint(28);
    return v14;
FuzzerInjectionPoint(29);
}
FuzzerInjectionPoint(30);
const v31 = f13();
FuzzerInjectionPoint(31);
v31[5] = v31;
FuzzerInjectionPoint(32);
f13();
FuzzerInjectionPoint(33);
%OptimizeMaglevOnNextCall(f13);
FuzzerInjectionPoint(34);
f13();
FuzzerInjectionPoint(35);