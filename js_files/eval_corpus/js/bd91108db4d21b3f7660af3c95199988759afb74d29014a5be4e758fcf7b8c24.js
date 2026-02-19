
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v2 = new F0();
FuzzerInjectionPoint(5);
class C3 {

    static f;

    g = v2;

}
FuzzerInjectionPoint(9);
const v4 = new C3();
FuzzerInjectionPoint(10);
v4.b = v4;
FuzzerInjectionPoint(11);
new C3();
FuzzerInjectionPoint(12);
C3.constructor;
FuzzerInjectionPoint(13);
2316 & 2316;
FuzzerInjectionPoint(14);
new Int16Array(2316);
FuzzerInjectionPoint(15);
function f15() {
FuzzerInjectionPoint(16);
    const v16 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(17);
    for (let v17 = 0; v17 < 5; v17++) {
FuzzerInjectionPoint(18);
        const v18 = v17++;
FuzzerInjectionPoint(19);
        v18 - v18;
FuzzerInjectionPoint(20);
        ArrayBuffer.length;
FuzzerInjectionPoint(21);
        const v25 = new ArrayBuffer(257, { maxByteLength: 257 });
FuzzerInjectionPoint(22);
        try { new Int32Array(Int32Array, Int32Array, 257); } catch (e) {}
FuzzerInjectionPoint(23);
        const v28 = new Int32Array(v25);
FuzzerInjectionPoint(24);
        try { v28.map(v16); } catch (e) {}
FuzzerInjectionPoint(25);
        v17 & v17;
FuzzerInjectionPoint(26);
        const v31 = v16[v17];
FuzzerInjectionPoint(27);
        const v32 = v31 != v31;
FuzzerInjectionPoint(28);
        [536870887,6];
FuzzerInjectionPoint(29);
        v32 || v32;
FuzzerInjectionPoint(30);
    }
FuzzerInjectionPoint(31);
}
FuzzerInjectionPoint(32);
f15();
FuzzerInjectionPoint(33);
f15();
FuzzerInjectionPoint(34);
%OptimizeMaglevOnNextCall(f15);
FuzzerInjectionPoint(35);
f15();