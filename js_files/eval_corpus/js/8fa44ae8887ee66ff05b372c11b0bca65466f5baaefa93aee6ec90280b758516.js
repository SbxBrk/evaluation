
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
function f3() {
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
class C4 extends f3 {

}
FuzzerInjectionPoint(7);
Array.d = Array;
FuzzerInjectionPoint(8);
function f12() {
FuzzerInjectionPoint(9);
    for (let v13 = 0; v13 < 5; v13++) {
FuzzerInjectionPoint(10);
        const v15 = new Float64Array();
FuzzerInjectionPoint(11);
        v15.__proto__ = Uint32Array;
FuzzerInjectionPoint(12);
        function F16(a18) {
FuzzerInjectionPoint(13);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(14);
        }
FuzzerInjectionPoint(15);
        const v21 = new Uint8ClampedArray(4096);
FuzzerInjectionPoint(16);
        new Float32Array(F16, ...v21, 4096);
FuzzerInjectionPoint(17);
    }
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f12();