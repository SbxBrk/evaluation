
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v6 = new ArrayBuffer(33, { maxByteLength: 495649646 });
FuzzerInjectionPoint(5);
const v8 = new BigUint64Array(v6);
FuzzerInjectionPoint(6);
function f9(a10, a11) {
FuzzerInjectionPoint(7);
    return a10;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
function f12(a13, a14) {
FuzzerInjectionPoint(10);
    return v8;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f9[Symbol.species] = f12;
FuzzerInjectionPoint(13);
v8.constructor = f9;
FuzzerInjectionPoint(14);
class C17 extends F0 {

    constructor(a19, a20, a21) {
FuzzerInjectionPoint(16);
        super();
FuzzerInjectionPoint(17);
        v8.slice(a21, a21);
FuzzerInjectionPoint(18);
    }

}
FuzzerInjectionPoint(20);
new C17();