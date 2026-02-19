
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1(a3, a4) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
new F1();
FuzzerInjectionPoint(5);
class C7 {

    static #a;

    constructor(a9, a10) {
FuzzerInjectionPoint(8);
        a9 ?? a9;
FuzzerInjectionPoint(9);
    }

}
FuzzerInjectionPoint(11);
try { C7(); } catch (e) {}
FuzzerInjectionPoint(12);
new C7();
FuzzerInjectionPoint(13);
const v21 = new Int8Array(6);
FuzzerInjectionPoint(14);
const v22 = v21.entries();
FuzzerInjectionPoint(15);
try { v22.reduce(BigUint64Array); } catch (e) {}
FuzzerInjectionPoint(16);
class C29 {

}
FuzzerInjectionPoint(18);
function f30() {
FuzzerInjectionPoint(19);
    const v31 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(20);
    try { v31.map(); } catch (e) {}
FuzzerInjectionPoint(21);
    v31.filter;
FuzzerInjectionPoint(22);
    for (let v34 = 0; v34 < 5; v34++) {
FuzzerInjectionPoint(23);
        const v35 = v34 != v34;
FuzzerInjectionPoint(24);
        v35 && v35;
FuzzerInjectionPoint(25);
        Float64Array.BYTES_PER_ELEMENT = Float64Array;
FuzzerInjectionPoint(26);
        Float64Array.__proto__ = Uint32Array;
FuzzerInjectionPoint(27);
        function F38(a40) {
FuzzerInjectionPoint(28);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(29);
        }
FuzzerInjectionPoint(30);
        F38.length;
FuzzerInjectionPoint(31);
        Uint8ClampedArray.e = Uint8ClampedArray;
FuzzerInjectionPoint(32);
        Uint8ClampedArray.from(v34).fill(6);
FuzzerInjectionPoint(33);
        const v45 = new Uint8ClampedArray(4096);
FuzzerInjectionPoint(34);
        new Float32Array(F38, ...v45, 4096);
FuzzerInjectionPoint(35);
        function F47(a49, a50, a51) {
FuzzerInjectionPoint(36);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(37);
            try { a49.set(); } catch (e) {}
FuzzerInjectionPoint(38);
            !a49;
FuzzerInjectionPoint(39);
        }
FuzzerInjectionPoint(40);
        F47.b = F47;
FuzzerInjectionPoint(41);
        !(v35 && v35);
FuzzerInjectionPoint(42);
    }
FuzzerInjectionPoint(43);
}
FuzzerInjectionPoint(44);
try { f30.call(); } catch (e) {}
FuzzerInjectionPoint(45);
%OptimizeMaglevOnNextCall(f30);
FuzzerInjectionPoint(46);
f30();