
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Set();
FuzzerInjectionPoint(2);
const v4 = new BigUint64Array(6);
FuzzerInjectionPoint(3);
new Float32Array(13);
FuzzerInjectionPoint(4);
new Int8Array(257);
FuzzerInjectionPoint(5);
class C11 {

    constructor(a13, a14, a15) {
FuzzerInjectionPoint(7);
        try { a14(); } catch (e) {}
FuzzerInjectionPoint(8);
        this + 257;
FuzzerInjectionPoint(9);
        -377728.17589771515 >>> a15;
FuzzerInjectionPoint(10);
        Math.sign();
FuzzerInjectionPoint(11);
        Math.cbrt(a15);
FuzzerInjectionPoint(12);
    }

}
FuzzerInjectionPoint(14);
new C11(257, 257, 13);
FuzzerInjectionPoint(15);
class C26 extends v4.constructor {

}