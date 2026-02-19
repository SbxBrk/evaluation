
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.g = F0;
FuzzerInjectionPoint(4);
    this.g = 127;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
new F0();
FuzzerInjectionPoint(7);
new F0();
FuzzerInjectionPoint(8);
new F0();
FuzzerInjectionPoint(9);
new BigInt64Array(2);
FuzzerInjectionPoint(10);
new BigUint64Array(5);
FuzzerInjectionPoint(11);
new Uint32Array(993);
FuzzerInjectionPoint(12);
function f16() {
FuzzerInjectionPoint(13);
    const v17 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(14);
    const v18 = v17.keys();
FuzzerInjectionPoint(15);
    v18[0] = v18;
FuzzerInjectionPoint(16);
    for (let v19 = 0; v19 < 5; v19++) {
FuzzerInjectionPoint(17);
        v19 >> v19;
FuzzerInjectionPoint(18);
        const v21 = [v17];
FuzzerInjectionPoint(19);
        v18[0];
FuzzerInjectionPoint(20);
        v21[0];
FuzzerInjectionPoint(21);
    }
FuzzerInjectionPoint(22);
    const v26 = new Uint8ClampedArray(1);
FuzzerInjectionPoint(23);
    v26[0] = 1024;
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
f16();
FuzzerInjectionPoint(26);
f16();
FuzzerInjectionPoint(27);
%OptimizeMaglevOnNextCall(f16);
FuzzerInjectionPoint(28);
f16();
FuzzerInjectionPoint(29);