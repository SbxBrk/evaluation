
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Float64Array();
FuzzerInjectionPoint(2);
for (let v4 = 0; v4 < 5; v4++) {
FuzzerInjectionPoint(3);
    new Int16Array(2891);
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
function f7(a8, a9) {
FuzzerInjectionPoint(6);
    new Int8Array();
FuzzerInjectionPoint(7);
    const v12 = {};
FuzzerInjectionPoint(8);
    return 4096;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v13 = f7();
FuzzerInjectionPoint(11);
const v14 = [-2147483647];
FuzzerInjectionPoint(12);
let v18 = -1311489710;
FuzzerInjectionPoint(13);
function f19() {
FuzzerInjectionPoint(14);
    let v20 = -163530867;
FuzzerInjectionPoint(15);
    const v21 = v18--;
FuzzerInjectionPoint(16);
    try { Int32Array(); } catch (e) {}
FuzzerInjectionPoint(17);
    v20--;
FuzzerInjectionPoint(18);
    function f25(a26, a27, a28, a29) {
FuzzerInjectionPoint(19);
        const v30 = { 234: a26 };
FuzzerInjectionPoint(20);
    }
FuzzerInjectionPoint(21);
    f25(v14, v13, v21, 452);
FuzzerInjectionPoint(22);
    f25(v14, v18);
FuzzerInjectionPoint(23);
    f25(v14, v20, v21, v18);
FuzzerInjectionPoint(24);
    return (13).name;
FuzzerInjectionPoint(25);
}
FuzzerInjectionPoint(26);
f19();
FuzzerInjectionPoint(27);
f19();
FuzzerInjectionPoint(28);
%OptimizeMaglevOnNextCall(f19);
FuzzerInjectionPoint(29);
f19(f19, 13);
FuzzerInjectionPoint(30);