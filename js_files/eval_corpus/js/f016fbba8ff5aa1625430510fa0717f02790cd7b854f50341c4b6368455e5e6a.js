
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Uint32Array(205);
FuzzerInjectionPoint(2);
const v8 = new Int32Array(4);
FuzzerInjectionPoint(3);
v8[0] = v8;
FuzzerInjectionPoint(4);
5 - 5;
FuzzerInjectionPoint(5);
const v12 = new Uint8Array(5);
FuzzerInjectionPoint(6);
try { v12.some(Int32Array); } catch (e) {}
FuzzerInjectionPoint(7);
1855 >> 1855;
FuzzerInjectionPoint(8);
const v17 = new Uint8ClampedArray(1855);
FuzzerInjectionPoint(9);
function f18() {
FuzzerInjectionPoint(10);
    const v19 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(11);
    try { v19.findLastIndex(Uint8ClampedArray); } catch (e) {}
FuzzerInjectionPoint(12);
    v19[0] = v17;
FuzzerInjectionPoint(13);
    for (let v21 = 0; v21 < 5; v21++) {
FuzzerInjectionPoint(14);
        const v22 = v19[0];
FuzzerInjectionPoint(15);
        const v23 = v22[818];
FuzzerInjectionPoint(16);
        v23 >>> v23;
FuzzerInjectionPoint(17);
        const v25 = {};
FuzzerInjectionPoint(18);
        v22[0] = v22;
FuzzerInjectionPoint(19);
        const v26 = v19[0];
FuzzerInjectionPoint(20);
        v26[427] = v26;
FuzzerInjectionPoint(21);
        let v27 = v26[6];
FuzzerInjectionPoint(22);
        v27++;
FuzzerInjectionPoint(23);
    }
FuzzerInjectionPoint(24);
    return f18;
FuzzerInjectionPoint(25);
}
FuzzerInjectionPoint(26);
f18();
FuzzerInjectionPoint(27);
%OptimizeMaglevOnNextCall(f18());
FuzzerInjectionPoint(28);
f18();
FuzzerInjectionPoint(29);