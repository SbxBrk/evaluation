
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f5(a6) {
FuzzerInjectionPoint(2);
    -Infinity;
FuzzerInjectionPoint(3);
    return f5;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
f5();
FuzzerInjectionPoint(6);
function f9(a10, a11, a12, a13) {
FuzzerInjectionPoint(7);
    return a11;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
Symbol.for();
FuzzerInjectionPoint(10);
f9();
FuzzerInjectionPoint(11);
class C17 extends Uint16Array {

}
FuzzerInjectionPoint(13);
const v19 = new BigUint64Array();
FuzzerInjectionPoint(14);
function f20() {
FuzzerInjectionPoint(15);
    (BigUint64Array in Int32Array) + 9;
FuzzerInjectionPoint(16);
    const v26 = !v19.length;
FuzzerInjectionPoint(17);
    v26 && v26;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f20();
FuzzerInjectionPoint(20);
f20();
FuzzerInjectionPoint(21);
%OptimizeMaglevOnNextCall(f20);
FuzzerInjectionPoint(22);
f20();