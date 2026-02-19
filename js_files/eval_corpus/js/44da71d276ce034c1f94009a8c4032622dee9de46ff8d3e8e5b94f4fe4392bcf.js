
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint16Array(8);
FuzzerInjectionPoint(2);
const v5 = new Float64Array(60);
FuzzerInjectionPoint(3);
v5.set(v2);
FuzzerInjectionPoint(4);
const v8 = Array();
FuzzerInjectionPoint(5);
function f9() {
FuzzerInjectionPoint(6);
    for (let v10 = 0; v10 < 5; v10++) {
FuzzerInjectionPoint(7);
        v8[v10];
FuzzerInjectionPoint(8);
        class C13 {

        }
FuzzerInjectionPoint(10);
        const v14 = -820951.1312244651 instanceof C13;
FuzzerInjectionPoint(11);
        v14 || v14;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    const v16 = /Z()D{z}?/mdi;
FuzzerInjectionPoint(14);
    v16.d = v16;
FuzzerInjectionPoint(15);
    const v17 = /gp1vn/mdsgy;
FuzzerInjectionPoint(16);
    const v18 = [0.2385634278576284,3.0,9.333112763948677,-Infinity];
FuzzerInjectionPoint(17);
    try { new v16(v16, v17, ...v18, v17); } catch (e) {}
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f9();
FuzzerInjectionPoint(20);
f9();
FuzzerInjectionPoint(21);
%OptimizeMaglevOnNextCall(f9);
FuzzerInjectionPoint(22);
f9();