
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
"b" || 0.39390109426413844;
FuzzerInjectionPoint(2);
for (let v6 = 0; v6 < 32; v6++) {
FuzzerInjectionPoint(3);
    const t2 = "b";
FuzzerInjectionPoint(4);
    t2["p" + v6] = v6;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v12 = new Int32Array(10);
FuzzerInjectionPoint(7);
new Float64Array(2);
FuzzerInjectionPoint(8);
new BigInt64Array(90);
FuzzerInjectionPoint(9);
class C19 {

}
FuzzerInjectionPoint(11);
function f20(a21) {
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
Float32Array.toString = f20;
FuzzerInjectionPoint(14);
function f23() {
FuzzerInjectionPoint(15);
    let v24;
FuzzerInjectionPoint(16);
    try { v24 = ("object").substring(10, 10); } catch (e) {}
FuzzerInjectionPoint(17);
    const v25 = v12[v24];
FuzzerInjectionPoint(18);
    try {
FuzzerInjectionPoint(19);
        C19.getOwnPropertyDescriptors(v24, v24, 10, v25);
FuzzerInjectionPoint(20);
    } catch(e27) {
FuzzerInjectionPoint(21);
    }
FuzzerInjectionPoint(22);
    function f28(a29, a30, a31) {
FuzzerInjectionPoint(23);
    }
FuzzerInjectionPoint(24);
    class C32 {

        [C19] = f28;

        static [Float32Array] = f23;

    }
FuzzerInjectionPoint(28);
}
FuzzerInjectionPoint(29);
f23();
FuzzerInjectionPoint(30);
f23();
FuzzerInjectionPoint(31);
%OptimizeMaglevOnNextCall(f23);
FuzzerInjectionPoint(32);
f23();