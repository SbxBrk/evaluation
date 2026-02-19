
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Int16Array(10);
FuzzerInjectionPoint(2);
BigUint64Array.prototype = BigUint64Array;
FuzzerInjectionPoint(3);
const v5 = new BigUint64Array();
FuzzerInjectionPoint(4);
Uint32Array.length = Uint32Array;
FuzzerInjectionPoint(5);
Uint32Array.BYTES_PER_ELEMENT = Uint32Array;
FuzzerInjectionPoint(6);
function f8(a9, a10) {
FuzzerInjectionPoint(7);
    a9 >>> a9;
FuzzerInjectionPoint(8);
    a10.prototype;
FuzzerInjectionPoint(9);
    const v13 = { [a9]: Int16Array, g: Uint32Array, h: a10 };
FuzzerInjectionPoint(10);
    try { v13.toSorted(a9); } catch (e) {}
FuzzerInjectionPoint(11);
    return v13;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f8(10, Int16Array);
FuzzerInjectionPoint(14);
f8(10, 5)[10];
FuzzerInjectionPoint(15);
f8(3184, v5);
FuzzerInjectionPoint(16);
const v21 = /abc?/musg;
FuzzerInjectionPoint(17);
const v22 = /ab\b\d\bcd/mvsgi;
FuzzerInjectionPoint(18);
function f23(a24, a25) {
FuzzerInjectionPoint(19);
    a24.e = a24;
FuzzerInjectionPoint(20);
    "string" + ("0").__proto__;
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
f23(v21);
FuzzerInjectionPoint(23);
f23(v21);
FuzzerInjectionPoint(24);
%OptimizeMaglevOnNextCall(f23);
FuzzerInjectionPoint(25);
f23(v22);
FuzzerInjectionPoint(26);