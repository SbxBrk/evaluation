
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Uint16Array();
FuzzerInjectionPoint(2);
const v5 = new Float32Array(13);
FuzzerInjectionPoint(3);
function f6(a7, a8) {
FuzzerInjectionPoint(4);
    let v9;
FuzzerInjectionPoint(5);
    try { v9 = a7(127, f6); } catch (e) {}
FuzzerInjectionPoint(6);
    return v9;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f6(f6);
FuzzerInjectionPoint(9);
%OptimizeMaglevOnNextCall(f6);
FuzzerInjectionPoint(10);
f6(v1, Float32Array);
FuzzerInjectionPoint(11);
const v12 = [v1,v1,v1];
FuzzerInjectionPoint(12);
Uint8Array.from(v5);
FuzzerInjectionPoint(13);
function f15(a16, a17) {
FuzzerInjectionPoint(14);
    a16[16];
FuzzerInjectionPoint(15);
    const v20 = 5.0 <= 5.0;
FuzzerInjectionPoint(16);
    function f21(a22, a23, a24) {
FuzzerInjectionPoint(17);
        const v25 = { [v20]: v20 };
FuzzerInjectionPoint(18);
        try { v25(v25); } catch (e) {}
FuzzerInjectionPoint(19);
        return v1;
FuzzerInjectionPoint(20);
    }
FuzzerInjectionPoint(21);
    f21(a17, v20, f15);
FuzzerInjectionPoint(22);
    return Uint8Array;
FuzzerInjectionPoint(23);
}
FuzzerInjectionPoint(24);
class C28 {

    constructor(a30, a31) {
FuzzerInjectionPoint(26);
        this.e(v12);
FuzzerInjectionPoint(27);
        this.e(a30);
FuzzerInjectionPoint(28);
        %OptimizeFunctionOnNextCall(f15);
FuzzerInjectionPoint(29);
        f15(this);
FuzzerInjectionPoint(30);
    }

    e = f15;

}
FuzzerInjectionPoint(33);
new C28(v1);