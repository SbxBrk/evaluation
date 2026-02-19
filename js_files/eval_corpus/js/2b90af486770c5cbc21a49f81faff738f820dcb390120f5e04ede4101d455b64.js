
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Uint8ClampedArray(64);
FuzzerInjectionPoint(2);
const v5 = new Float32Array(8);
FuzzerInjectionPoint(3);
v5[4];
FuzzerInjectionPoint(4);
const v9 = new Int16Array(435);
FuzzerInjectionPoint(5);
const v10 = v9?.__defineGetter__;
FuzzerInjectionPoint(6);
try { new v10(Int16Array, 435); } catch (e) {}
FuzzerInjectionPoint(7);
29004 >>> 29004;
FuzzerInjectionPoint(8);
3 >> 3;
FuzzerInjectionPoint(9);
let v21 = 1555759244;
FuzzerInjectionPoint(10);
v21--;
FuzzerInjectionPoint(11);
const v24 = `
FuzzerInjectionPoint(12);
    function F25(a27, a28, a29, a30) {
FuzzerInjectionPoint(13);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(14);
        try { this.hasOwnProperty(F25); } catch (e) {}
FuzzerInjectionPoint(15);
        try { a27.match(Float32Array); } catch (e) {}
FuzzerInjectionPoint(16);
        a27.charCodeAt(a29);
FuzzerInjectionPoint(17);
    }
FuzzerInjectionPoint(18);
    const v34 = new F25(v24, F25, v24);
FuzzerInjectionPoint(19);
    try { v34.constructor(8, Uint8ClampedArray, Uint8ClampedArray, v34); } catch (e) {}
FuzzerInjectionPoint(20);
    /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(21);
`;
FuzzerInjectionPoint(22);
const v38 = eval(v24);
FuzzerInjectionPoint(23);
try { v38.compile(3, v38); } catch (e) {}
FuzzerInjectionPoint(24);