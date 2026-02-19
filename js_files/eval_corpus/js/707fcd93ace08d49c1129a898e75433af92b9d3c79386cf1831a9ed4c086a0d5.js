
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Int8Array(0);
FuzzerInjectionPoint(2);
new Int8Array(10);
FuzzerInjectionPoint(3);
new Float32Array(0);
FuzzerInjectionPoint(4);
new Uint8ClampedArray(3);
FuzzerInjectionPoint(5);
4096 / 4096;
FuzzerInjectionPoint(6);
const v13 = -4096;
FuzzerInjectionPoint(7);
const v14 = v13 !== v13;
FuzzerInjectionPoint(8);
v14 && v14;
FuzzerInjectionPoint(9);
v13 % v13;
FuzzerInjectionPoint(10);
const v18 = new Uint8Array(4096);
FuzzerInjectionPoint(11);
let v19 = 55;
FuzzerInjectionPoint(12);
v19--;
FuzzerInjectionPoint(13);
v19--;
FuzzerInjectionPoint(14);
v19 >> v19;
FuzzerInjectionPoint(15);
const v24 = new Float64Array(v19);
FuzzerInjectionPoint(16);
const v25 = v24?.findLastIndex;
FuzzerInjectionPoint(17);
v25.name = v25;
FuzzerInjectionPoint(18);
try { new v25(Uint8Array); } catch (e) {}
FuzzerInjectionPoint(19);
function f27(a28, a29, a30, a31) {
FuzzerInjectionPoint(20);
    ~a28;
FuzzerInjectionPoint(21);
    a29 - a29;
FuzzerInjectionPoint(22);
    a31--;
FuzzerInjectionPoint(23);
    a28 >> a28;
FuzzerInjectionPoint(24);
    a29 * a29;
FuzzerInjectionPoint(25);
    a30--;
FuzzerInjectionPoint(26);
    const v38 = a28 % a28;
FuzzerInjectionPoint(27);
    v38 ^ v38;
FuzzerInjectionPoint(28);
    return a31;
FuzzerInjectionPoint(29);
}
FuzzerInjectionPoint(30);
try { undefined.toString(v18); } catch (e) {}
FuzzerInjectionPoint(31);