
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Int32Array();
FuzzerInjectionPoint(2);
new Uint16Array();
FuzzerInjectionPoint(3);
function f10(a11, a12) {
FuzzerInjectionPoint(4);
    return false;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
function f13() {
FuzzerInjectionPoint(7);
    return false;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
function f14() {
FuzzerInjectionPoint(10);
    let v15 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(11);
    for (let v16 = 0; v16 < 5; v16++) {
FuzzerInjectionPoint(12);
        v15[v16];
FuzzerInjectionPoint(13);
        v15++;
FuzzerInjectionPoint(14);
        [];
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    function f20(a21) {
FuzzerInjectionPoint(17);
        return 280;
FuzzerInjectionPoint(18);
    }
FuzzerInjectionPoint(19);
    try { new Symbol(f20); } catch (e) {}
FuzzerInjectionPoint(20);
    const v26 = new Uint8ClampedArray(1);
FuzzerInjectionPoint(21);
    v26[0] = v26;
FuzzerInjectionPoint(22);
    return 2275;
FuzzerInjectionPoint(23);
}
FuzzerInjectionPoint(24);
f14();
FuzzerInjectionPoint(25);
f14();
FuzzerInjectionPoint(26);
%OptimizeMaglevOnNextCall(f14);
FuzzerInjectionPoint(27);
f14();
FuzzerInjectionPoint(28);