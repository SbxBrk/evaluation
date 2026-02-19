
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-128,1,-4294967296];
FuzzerInjectionPoint(2);
function f5() {
FuzzerInjectionPoint(3);
    const v7 = new Int16Array(7);
FuzzerInjectionPoint(4);
    let v8 = v7[6];
FuzzerInjectionPoint(5);
    v8--;
FuzzerInjectionPoint(6);
    let v10 = 151;
FuzzerInjectionPoint(7);
    let v11 = v10++;
FuzzerInjectionPoint(8);
    const v12 = v11--;
FuzzerInjectionPoint(9);
    v12 / v12;
FuzzerInjectionPoint(10);
    const v14 = new Uint32Array(0, 0, 0);
FuzzerInjectionPoint(11);
    v14.values();
FuzzerInjectionPoint(12);
    const v17 = new BigUint64Array(0, 0, 0);
FuzzerInjectionPoint(13);
    const v18 = v17.entries();
FuzzerInjectionPoint(14);
    const v19 = v18?.every;
FuzzerInjectionPoint(15);
    try { v19(v18); } catch (e) {}
FuzzerInjectionPoint(16);
    let v21;
FuzzerInjectionPoint(17);
    try { v21 = v17.copyWithin(0, Int16Array); } catch (e) {}
FuzzerInjectionPoint(18);
    try { v21.findIndex(); } catch (e) {}
FuzzerInjectionPoint(19);
    function f24(a25) {
FuzzerInjectionPoint(20);
        const v26 = a25 % a25;
FuzzerInjectionPoint(21);
        v26 - v26;
FuzzerInjectionPoint(22);
        const v28 = {};
FuzzerInjectionPoint(23);
    }
FuzzerInjectionPoint(24);
    try { f24(v0); } catch (e) {}
FuzzerInjectionPoint(25);
    const v30 = -(-4294967295);
FuzzerInjectionPoint(26);
    v30 + v30;
FuzzerInjectionPoint(27);
}
FuzzerInjectionPoint(28);
f5();
FuzzerInjectionPoint(29);
%PrepareFunctionForOptimization(f5);
FuzzerInjectionPoint(30);
%OptimizeMaglevOnNextCall(f5);
FuzzerInjectionPoint(31);
f5();
FuzzerInjectionPoint(32);
const v35 = new Date(Uint16Array);
FuzzerInjectionPoint(33);
v35.setHours();
FuzzerInjectionPoint(34);