
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = [[-9223372036854775808,2147483647,129,-9223372036854775808]];
FuzzerInjectionPoint(2);
class C4 {

}
FuzzerInjectionPoint(4);
function f6(a7, a8) {
FuzzerInjectionPoint(5);
    const v9 = a8?.constructor;
FuzzerInjectionPoint(6);
    try { v9(C4); } catch (e) {}
FuzzerInjectionPoint(7);
    const v21 = {

        valueOf(a12, a13, a14, a15) {
FuzzerInjectionPoint(9);
            return a7;
FuzzerInjectionPoint(10);
        },

        [Map](a17, a18) {
FuzzerInjectionPoint(12);
        },

        set b(a20) {
FuzzerInjectionPoint(14);
        },

    };
FuzzerInjectionPoint(16);
    return v9;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
function f23() {
FuzzerInjectionPoint(19);
    const v24 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(20);
    v24.every(Date);
FuzzerInjectionPoint(21);
    v3.length;
FuzzerInjectionPoint(22);
    let {...v27} = v3;
FuzzerInjectionPoint(23);
    let v28 = undefined;
FuzzerInjectionPoint(24);
    v28 = Uint32Array;
FuzzerInjectionPoint(25);
    v28--;
FuzzerInjectionPoint(26);
    let v30 = new WebAssembly.Global({ value: "f64", mutable: false }, 0.2181208025662945);
FuzzerInjectionPoint(27);
    for (let v31 = 0; v31 < 5; v31++) {
FuzzerInjectionPoint(28);
        Date[8];
FuzzerInjectionPoint(29);
        new Uint8Array(127);
FuzzerInjectionPoint(30);
        new Int16Array(5);
FuzzerInjectionPoint(31);
        new Float64Array(3);
FuzzerInjectionPoint(32);
        const v42 = v24[v31];
FuzzerInjectionPoint(33);
        v42 && v42;
FuzzerInjectionPoint(34);
    }
FuzzerInjectionPoint(35);
    new f6(v3);
FuzzerInjectionPoint(36);
    return f6(...v24, ...v24, ...v3, 65536);
FuzzerInjectionPoint(37);
}
FuzzerInjectionPoint(38);
f23();
FuzzerInjectionPoint(39);
f23();
FuzzerInjectionPoint(40);
%OptimizeMaglevOnNextCall(f23);
FuzzerInjectionPoint(41);
f23();