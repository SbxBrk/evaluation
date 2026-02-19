
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Symbol.isConcatSpreadable;
FuzzerInjectionPoint(2);
BigUint64Array[Symbol] = BigUint64Array;
FuzzerInjectionPoint(3);
Uint8Array.d = Uint8Array;
FuzzerInjectionPoint(4);
(185)[79];
FuzzerInjectionPoint(5);
[185,185];
FuzzerInjectionPoint(6);
[BigUint64Array];
FuzzerInjectionPoint(7);
const v11 = [BigUint64Array];
FuzzerInjectionPoint(8);
v11[Symbol] = 185;
FuzzerInjectionPoint(9);
let v13;
FuzzerInjectionPoint(10);
try { v13 = v11.concat(BigUint64Array); } catch (e) {}
FuzzerInjectionPoint(11);
v13.includes(v13);
FuzzerInjectionPoint(12);
[185,v11];
FuzzerInjectionPoint(13);
function f16() {
FuzzerInjectionPoint(14);
    const v17 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(15);
    for (let v18 = 0; v18 < 5; v18++) {
FuzzerInjectionPoint(16);
        v18++;
FuzzerInjectionPoint(17);
        v18 & v18;
FuzzerInjectionPoint(18);
        const v21 = v17[v18];
FuzzerInjectionPoint(19);
        v21 * v21;
FuzzerInjectionPoint(20);
        const v23 = v21 != v21;
FuzzerInjectionPoint(21);
        v23 || v23;
FuzzerInjectionPoint(22);
    }
FuzzerInjectionPoint(23);
    const v28 = -4294967295 != -4294967295;
FuzzerInjectionPoint(24);
    v28 || v28;
FuzzerInjectionPoint(25);
    undefined ?? undefined;
FuzzerInjectionPoint(26);
    return f16;
FuzzerInjectionPoint(27);
}
FuzzerInjectionPoint(28);
f16();
FuzzerInjectionPoint(29);
f16();
FuzzerInjectionPoint(30);
%OptimizeMaglevOnNextCall(f16);
FuzzerInjectionPoint(31);
const v33 = f16();
FuzzerInjectionPoint(32);
function f34() {
FuzzerInjectionPoint(33);
}
FuzzerInjectionPoint(34);
Object.defineProperty(v33, "constructor", { enumerable: true, get: f34 });
FuzzerInjectionPoint(35);
try { v33(); } catch (e) {}
FuzzerInjectionPoint(36);