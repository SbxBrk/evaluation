
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
try { new Set(); } catch (e) {}
FuzzerInjectionPoint(2);
new Set();
FuzzerInjectionPoint(3);
try { ("JG1FV").localeCompare(Set); } catch (e) {}
FuzzerInjectionPoint(4);
new BigInt64Array(9);
FuzzerInjectionPoint(5);
let v14 = 3886;
FuzzerInjectionPoint(6);
v14++;
FuzzerInjectionPoint(7);
2 > 2;
FuzzerInjectionPoint(8);
function f18(a19, a20, a21) {
FuzzerInjectionPoint(9);
    a21 ?? a21;
FuzzerInjectionPoint(10);
    const v23 = {};
FuzzerInjectionPoint(11);
    v23.e = v23;
FuzzerInjectionPoint(12);
    v23[2] = "valueOf";
FuzzerInjectionPoint(13);
    const v24 = v23[2];
FuzzerInjectionPoint(14);
    try { v24.trimEnd(); } catch (e) {}
FuzzerInjectionPoint(15);
    const v27 = !(!v24);
FuzzerInjectionPoint(16);
    v27 && v27;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
const v29 = f18();
FuzzerInjectionPoint(19);
v29 ?? v29;
FuzzerInjectionPoint(20);
f18();
FuzzerInjectionPoint(21);
%OptimizeMaglevOnNextCall(f18);
FuzzerInjectionPoint(22);
f18();
FuzzerInjectionPoint(23);
new Uint8Array(0);
FuzzerInjectionPoint(24);
new Int16Array(64);
FuzzerInjectionPoint(25);
const v40 = { maxByteLength: 590303428 };
FuzzerInjectionPoint(26);
v40.f = v40;
FuzzerInjectionPoint(27);
let v41 = 4096;
FuzzerInjectionPoint(28);
v41--;
FuzzerInjectionPoint(29);
const v43 = new SharedArrayBuffer(v41, v40);
FuzzerInjectionPoint(30);
const v45 = new Int16Array(v43);
FuzzerInjectionPoint(31);
v45[916] = v45;
FuzzerInjectionPoint(32);
new Int16Array(v45);
FuzzerInjectionPoint(33);