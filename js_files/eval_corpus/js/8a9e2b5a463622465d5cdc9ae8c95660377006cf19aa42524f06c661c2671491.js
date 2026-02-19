
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 {

}
FuzzerInjectionPoint(3);
const v3 = [90.38772463432883,-3.0,5.968903574409827];
FuzzerInjectionPoint(4);
function f4() {
FuzzerInjectionPoint(5);
    const v6 = ([4,-61572,9,1957989437,1073741824,128,-2]).filter;
FuzzerInjectionPoint(6);
    try { new v6(v3); } catch (e) {}
FuzzerInjectionPoint(7);
    for (let v8 = 0; v8 < 5; v8++) {
FuzzerInjectionPoint(8);
        v8 - v8;
FuzzerInjectionPoint(9);
        const v10 = v8 != v8;
FuzzerInjectionPoint(10);
        const v12 = new Float64Array();
FuzzerInjectionPoint(11);
        v12.__proto__ = Uint32Array;
FuzzerInjectionPoint(12);
        function F13(a15) {
FuzzerInjectionPoint(13);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(14);
        }
FuzzerInjectionPoint(15);
        const v18 = new Uint8ClampedArray(4096);
FuzzerInjectionPoint(16);
        const v19 = new Float32Array(F13, ...v18, 4096);
FuzzerInjectionPoint(17);
        function F20(a22, a23, a24) {
FuzzerInjectionPoint(18);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(19);
            this.propertyIsEnumerable(C2, v19);
FuzzerInjectionPoint(20);
        }
FuzzerInjectionPoint(21);
        v10 && v10;
FuzzerInjectionPoint(22);
    }
FuzzerInjectionPoint(23);
}
FuzzerInjectionPoint(24);
f4();
FuzzerInjectionPoint(25);
f4();
FuzzerInjectionPoint(26);
%OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(27);
f4();