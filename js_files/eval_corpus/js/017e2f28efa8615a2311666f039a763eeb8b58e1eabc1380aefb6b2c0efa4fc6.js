
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Uint16Array();
FuzzerInjectionPoint(2);
function f4() {
FuzzerInjectionPoint(3);
    const v5 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(4);
    try { v5.splice(f4, v1); } catch (e) {}
FuzzerInjectionPoint(5);
    for (let v7 = 0; v7 < 5; v7++) {
FuzzerInjectionPoint(6);
        ~v7;
FuzzerInjectionPoint(7);
        const v9 = v5[v7];
FuzzerInjectionPoint(8);
        const v10 = v9 || v9;
FuzzerInjectionPoint(9);
        v10 + v10;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    return {};
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
const v13 = f4();
FuzzerInjectionPoint(14);
v13.h;
FuzzerInjectionPoint(15);
v13 ?? v13;
FuzzerInjectionPoint(16);
f4();
FuzzerInjectionPoint(17);
%OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(18);
const v17 = f4();
FuzzerInjectionPoint(19);
v17.h = v17;
FuzzerInjectionPoint(20);
new BigUint64Array(256);
FuzzerInjectionPoint(21);
new Uint32Array(4);
FuzzerInjectionPoint(22);