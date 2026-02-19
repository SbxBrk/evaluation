
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-1000000000000.0,330.62649525440634,-1000000000.0,-0.0,-4.0,1000000000.0];
FuzzerInjectionPoint(2);
class C2 {

}
FuzzerInjectionPoint(4);
const v3 = new C2();
FuzzerInjectionPoint(5);
v3.constructor;
FuzzerInjectionPoint(6);
new C2();
FuzzerInjectionPoint(7);
new C2();
FuzzerInjectionPoint(8);
class C8 extends C2 {

    toString(a10, a11) {
FuzzerInjectionPoint(10);
        C2 | v1;
FuzzerInjectionPoint(11);
        return v1;
FuzzerInjectionPoint(12);
    }

}
FuzzerInjectionPoint(14);
let v15;
FuzzerInjectionPoint(15);
try { v15 = new Float32Array(v1, C8); } catch (e) {}
FuzzerInjectionPoint(16);
try { v15.toLocaleString(); } catch (e) {}
FuzzerInjectionPoint(17);
Uint32Array.prototype = Uint32Array;
FuzzerInjectionPoint(18);
class C18 {

}
FuzzerInjectionPoint(20);
[90.38772463432883,-3.0,5.968903574409827];
FuzzerInjectionPoint(21);
function f20() {
FuzzerInjectionPoint(22);
    const v21 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(23);
    try { v21.map(v21); } catch (e) {}
FuzzerInjectionPoint(24);
    const v23 = v21.filter;

    const v24 = v23 ?? v23;
FuzzerInjectionPoint(26);
    v24 ?? v24;
FuzzerInjectionPoint(27);
    for (let v26 = 0; v26 < 5; v26++) {
FuzzerInjectionPoint(28);
        Float64Array.name;
FuzzerInjectionPoint(29);
        Float64Array.__proto__ = Uint32Array;
FuzzerInjectionPoint(30);
        function F29(a31) {
FuzzerInjectionPoint(31);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(32);
        }
FuzzerInjectionPoint(33);
        F29.arguments = F29;
FuzzerInjectionPoint(34);
        const v34 = new Uint8ClampedArray(4096);
FuzzerInjectionPoint(35);
        new Float32Array(F29, ...v34, 4096);
FuzzerInjectionPoint(36);
    }
FuzzerInjectionPoint(37);
}
FuzzerInjectionPoint(38);
f20();
FuzzerInjectionPoint(39);
%OptimizeMaglevOnNextCall(f20);
FuzzerInjectionPoint(40);
f20();