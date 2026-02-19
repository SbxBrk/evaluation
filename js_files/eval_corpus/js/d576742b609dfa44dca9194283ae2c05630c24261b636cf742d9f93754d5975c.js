
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Int16Array(0);
FuzzerInjectionPoint(2);
new BigUint64Array(128);
FuzzerInjectionPoint(3);
3349 + 3349;
FuzzerInjectionPoint(4);
const v9 = new Float32Array(3349);
FuzzerInjectionPoint(5);
v9[11] = v9;
FuzzerInjectionPoint(6);
let v11 = undefined;
FuzzerInjectionPoint(7);
v11 ?? v11;
FuzzerInjectionPoint(8);
function f13() {
FuzzerInjectionPoint(9);
    const v14 = [511777241];
FuzzerInjectionPoint(10);
    v14[4] = v14;
FuzzerInjectionPoint(11);
    for (let v15 = 0; v15 < 5; v15++) {
FuzzerInjectionPoint(12);
        const v16 = v14[v15];
FuzzerInjectionPoint(13);
        v16 <= v16;
FuzzerInjectionPoint(14);
        const v18 = v11--;
FuzzerInjectionPoint(15);
        v18 - v18;
FuzzerInjectionPoint(16);
        -v16;
FuzzerInjectionPoint(17);
    }
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f13.length;
FuzzerInjectionPoint(20);
f13();
FuzzerInjectionPoint(21);
f13();
FuzzerInjectionPoint(22);
%OptimizeMaglevOnNextCall(f13);
FuzzerInjectionPoint(23);
f13();
FuzzerInjectionPoint(24);