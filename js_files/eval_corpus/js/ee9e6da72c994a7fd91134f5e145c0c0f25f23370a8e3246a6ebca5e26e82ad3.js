
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-1081297551];
FuzzerInjectionPoint(2);
const v6 = new SharedArrayBuffer(2459, { maxByteLength: 2459 });
FuzzerInjectionPoint(3);
const v7 = new Int16Array(v6);
FuzzerInjectionPoint(4);
function f9(a10) {
FuzzerInjectionPoint(5);
    return v1;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
class C11 extends f9 {

    2147483649;

}
FuzzerInjectionPoint(10);
new C11();
FuzzerInjectionPoint(11);
for (let v13 = 0; v13 < 5; v13++) {
FuzzerInjectionPoint(12);
    Array(v13).concat(v1);
FuzzerInjectionPoint(13);
    v1.__proto__ = v7;
FuzzerInjectionPoint(14);
}