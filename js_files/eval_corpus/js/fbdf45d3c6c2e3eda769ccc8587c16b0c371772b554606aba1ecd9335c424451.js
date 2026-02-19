
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4) {
FuzzerInjectionPoint(2);
    try { a3.constructor(a3, a4, 127, a3); } catch (e) {}
FuzzerInjectionPoint(3);
    class C6 {

    }
FuzzerInjectionPoint(5);
    C6[-4294967295] = -4294967295;
FuzzerInjectionPoint(6);
    class C7 {

    }
FuzzerInjectionPoint(8);
    new BigInt64Array(127);
FuzzerInjectionPoint(9);
    new Float32Array();
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v14 = new Uint8Array(255);
FuzzerInjectionPoint(12);
v14.find(f2);