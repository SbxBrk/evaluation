
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Uint8ClampedArray();
FuzzerInjectionPoint(2);
Symbol.iterator;
FuzzerInjectionPoint(3);
const v9 = {};
FuzzerInjectionPoint(4);
new Float32Array();
FuzzerInjectionPoint(5);
new BigUint64Array();
FuzzerInjectionPoint(6);
new Uint16Array();
FuzzerInjectionPoint(7);
new Uint16Array();
FuzzerInjectionPoint(8);
const v22 = new Float64Array();
FuzzerInjectionPoint(9);
v22.set(v22);
FuzzerInjectionPoint(10);
const v25 = Array();
FuzzerInjectionPoint(11);
function f26() {
FuzzerInjectionPoint(12);
    for (let v27 = 0; v27 < 5; v27++) {
FuzzerInjectionPoint(13);
        v25[v27];
FuzzerInjectionPoint(14);
        class C30 {

        }
FuzzerInjectionPoint(16);
        const v31 = -820951.1312244651 instanceof C30;
FuzzerInjectionPoint(17);
        v31 || v31;
FuzzerInjectionPoint(18);
    }
FuzzerInjectionPoint(19);
    const v33 = /Z()D{z}?/mdi;
FuzzerInjectionPoint(20);
    v33.d = v33;
FuzzerInjectionPoint(21);
    const v34 = /gp1vn/mdsgy;
FuzzerInjectionPoint(22);
    const v35 = [0.2385634278576284,3.0,9.333112763948677,-Infinity];
FuzzerInjectionPoint(23);
    try { new v33(v33, v34, ...v35); } catch (e) {}
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
f26();
FuzzerInjectionPoint(26);
f26();
FuzzerInjectionPoint(27);
%OptimizeMaglevOnNextCall(f26);
FuzzerInjectionPoint(28);
f26();