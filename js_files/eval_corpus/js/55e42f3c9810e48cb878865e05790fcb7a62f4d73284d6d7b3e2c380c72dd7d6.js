
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    let v3 = undefined;
FuzzerInjectionPoint(3);
    const v4 = {};
FuzzerInjectionPoint(4);
    const v5 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(5);
    for (let v6 = 0; v6 < 5; v6++) {
FuzzerInjectionPoint(6);
        const v7 = v5[v6];
FuzzerInjectionPoint(7);
        v3--;
FuzzerInjectionPoint(8);
        [v7];
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    const v12 = {};
FuzzerInjectionPoint(11);
    try { Symbol(); } catch (e) {}
FuzzerInjectionPoint(12);
    const v16 = new Uint8ClampedArray();
FuzzerInjectionPoint(13);
    v16[0] = v16;
FuzzerInjectionPoint(14);
    Math - Math;
FuzzerInjectionPoint(15);
    const v18 = BigUint64Array--;
FuzzerInjectionPoint(16);
    Math.atan2();
FuzzerInjectionPoint(17);
    ~Math.max(v18);
FuzzerInjectionPoint(18);
    return f1;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
const v22 = f1();
FuzzerInjectionPoint(21);
f1();
FuzzerInjectionPoint(22);
const v25 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(23);
function f26(a27, a28) {
FuzzerInjectionPoint(24);
    %OptimizeFunctionOnNextCall(v22);
FuzzerInjectionPoint(25);
    v22();
FuzzerInjectionPoint(26);
}
FuzzerInjectionPoint(27);
v25.toString = f26;
FuzzerInjectionPoint(28);
class C30 extends Set {

    [v25] = v25;

}