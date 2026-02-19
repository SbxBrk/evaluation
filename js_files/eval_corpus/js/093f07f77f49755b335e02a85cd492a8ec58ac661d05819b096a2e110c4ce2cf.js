
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v4;
FuzzerInjectionPoint(2);
try { v4 = Float32Array(true, -268435456n); } catch (e) {}
FuzzerInjectionPoint(3);
const v5 = new Float32Array(v4, v4);
FuzzerInjectionPoint(4);
532 ?? 532;
FuzzerInjectionPoint(5);
Array.d = Array;
FuzzerInjectionPoint(6);
v5.join();
FuzzerInjectionPoint(7);
class C12 {

}
FuzzerInjectionPoint(9);
const v13 = [90.38772463432883,-3.0,5.968903574409827];
FuzzerInjectionPoint(10);
v13 ?? v13;
FuzzerInjectionPoint(11);
function f15() {
FuzzerInjectionPoint(12);
    const v16 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(13);
    const v17 = v16?.filter;
FuzzerInjectionPoint(14);
    try { v17.constructor(v16); } catch (e) {}
FuzzerInjectionPoint(15);
    let v19;
FuzzerInjectionPoint(16);
    try { v19 = new v17(v13); } catch (e) {}
FuzzerInjectionPoint(17);
    v19 ?? v19;
FuzzerInjectionPoint(18);
    for (let v21 = 0; v21 < 5; v21++) {
FuzzerInjectionPoint(19);
        v21 - v21;
FuzzerInjectionPoint(20);
        const v23 = v21 != v21;
FuzzerInjectionPoint(21);
        const v25 = new Float64Array();
FuzzerInjectionPoint(22);
        v25.__proto__ = Uint32Array;
FuzzerInjectionPoint(23);
        function F27(a29) {
FuzzerInjectionPoint(24);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(25);
        }
FuzzerInjectionPoint(26);
        const v32 = new Uint8ClampedArray(4096);
FuzzerInjectionPoint(27);
        const v33 = new Float32Array(F27, ...v32, 4096);
FuzzerInjectionPoint(28);
        function F34(a36, a37, a38) {
FuzzerInjectionPoint(29);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(30);
            this.propertyIsEnumerable(C12, v33);
FuzzerInjectionPoint(31);
        }
FuzzerInjectionPoint(32);
        v23 && v23;
FuzzerInjectionPoint(33);
    }
FuzzerInjectionPoint(34);
}
FuzzerInjectionPoint(35);
f15();
FuzzerInjectionPoint(36);
f15();
FuzzerInjectionPoint(37);
%OptimizeMaglevOnNextCall(f15);
FuzzerInjectionPoint(38);
const v43 = f15();
FuzzerInjectionPoint(39);
v43 ?? v43;