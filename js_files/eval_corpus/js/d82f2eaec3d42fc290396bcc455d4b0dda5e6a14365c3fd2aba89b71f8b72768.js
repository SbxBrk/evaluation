
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C4 {

}
FuzzerInjectionPoint(3);
const v5 = [90.38772463432883,-3.0,5.968903574409827];
FuzzerInjectionPoint(4);
function f6() {
FuzzerInjectionPoint(5);
    const v8 = ([4,-61572,9,1957989437,1073741824,128,-2]).filter;
FuzzerInjectionPoint(6);
    try { v8(); } catch (e) {}
FuzzerInjectionPoint(7);
    let v10;
FuzzerInjectionPoint(8);
    try { v10 = new v8(v5); } catch (e) {}
FuzzerInjectionPoint(9);
    function f11() {
FuzzerInjectionPoint(10);
        return f11;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    f11();
FuzzerInjectionPoint(13);
    f11();
FuzzerInjectionPoint(14);
    v10 ?? v10;
FuzzerInjectionPoint(15);
    for (let v15 = 0; v15 < 5; v15++) {
FuzzerInjectionPoint(16);
        let v16 = v15 - v15;
FuzzerInjectionPoint(17);
        v15 != v16++;
FuzzerInjectionPoint(18);
        const v20 = new Float64Array();
FuzzerInjectionPoint(19);
        try { v20.find(v8); } catch (e) {}
FuzzerInjectionPoint(20);
        v20.__proto__ = Uint32Array;
FuzzerInjectionPoint(21);
        function F22(a24) {
FuzzerInjectionPoint(22);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(23);
        }
FuzzerInjectionPoint(24);
        const v27 = new Uint8ClampedArray(4096);
FuzzerInjectionPoint(25);
        v27[1670];
FuzzerInjectionPoint(26);
        const v29 = new Float32Array(F22, ...v27, 4096);
FuzzerInjectionPoint(27);
        function F30(a32, a33, a34) {
FuzzerInjectionPoint(28);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(29);
            this.propertyIsEnumerable(C4, v29);
FuzzerInjectionPoint(30);
        }
FuzzerInjectionPoint(31);
    }
FuzzerInjectionPoint(32);
}
FuzzerInjectionPoint(33);
f6();
FuzzerInjectionPoint(34);
f6();
FuzzerInjectionPoint(35);
%OptimizeMaglevOnNextCall(f6);
FuzzerInjectionPoint(36);
f6();