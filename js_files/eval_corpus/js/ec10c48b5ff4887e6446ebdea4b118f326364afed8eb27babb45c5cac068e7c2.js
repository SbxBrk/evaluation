
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new BigInt64Array(4);
FuzzerInjectionPoint(2);
new Int8Array(2);
FuzzerInjectionPoint(3);
new BigUint64Array(16);
FuzzerInjectionPoint(4);
function f16(a17) {
FuzzerInjectionPoint(5);
    -Infinity;
FuzzerInjectionPoint(6);
    return f16;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f16();
FuzzerInjectionPoint(9);
function f20(a21, a22, a23, a24) {
FuzzerInjectionPoint(10);
    return a22;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
Symbol.for();
FuzzerInjectionPoint(13);
f20();
FuzzerInjectionPoint(14);
class C28 extends Uint16Array {

}
FuzzerInjectionPoint(16);
const v30 = new BigUint64Array();
FuzzerInjectionPoint(17);
function f31() {
FuzzerInjectionPoint(18);
    (BigUint64Array in Int32Array) + 9;
FuzzerInjectionPoint(19);
    const v37 = !v30.length;
FuzzerInjectionPoint(20);
    v37 && v37;
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
f31();
FuzzerInjectionPoint(23);
f31();
FuzzerInjectionPoint(24);
%OptimizeMaglevOnNextCall(f31);
FuzzerInjectionPoint(25);
f31();
FuzzerInjectionPoint(26);
function F44(a46, a47, a48, a49) {
FuzzerInjectionPoint(27);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(28);
    const v51 = Array(4096);
FuzzerInjectionPoint(29);
    v51.fill();
FuzzerInjectionPoint(30);
    JSON.stringify([3567,3567,v51]);
FuzzerInjectionPoint(31);
}
FuzzerInjectionPoint(32);
new F44();