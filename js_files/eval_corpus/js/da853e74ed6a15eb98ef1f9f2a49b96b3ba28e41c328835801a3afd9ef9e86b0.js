
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F2(a4) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.d = a4;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
F2.d = F2;
FuzzerInjectionPoint(6);
new F2();
FuzzerInjectionPoint(7);
(256).constructor.parseInt(5, 256);
FuzzerInjectionPoint(8);
class C11 {

}
FuzzerInjectionPoint(10);
new C11();
FuzzerInjectionPoint(11);
new BigUint64Array(5);
FuzzerInjectionPoint(12);
class C14 {

    f;

}
FuzzerInjectionPoint(15);
C14.name = C14;
FuzzerInjectionPoint(16);
new Uint16Array(16, 5);
FuzzerInjectionPoint(17);
function f19() {
FuzzerInjectionPoint(18);
    const v20 = {};
FuzzerInjectionPoint(19);
    v20.f = v20;
FuzzerInjectionPoint(20);
    return v20;
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
for (const v22 in "toTimeString") {
FuzzerInjectionPoint(23);
    function F23(a25, a26, a27) {
FuzzerInjectionPoint(24);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(25);
        a27 ?? a27;
FuzzerInjectionPoint(26);
        F2.length = F2;
FuzzerInjectionPoint(27);
        try { F2(f19, F23); } catch (e) {}
FuzzerInjectionPoint(28);
    }
FuzzerInjectionPoint(29);
    new F23(f19, f19);
FuzzerInjectionPoint(30);
    F23.c = F23;
FuzzerInjectionPoint(31);
}
FuzzerInjectionPoint(32);
new BigInt64Array();
FuzzerInjectionPoint(33);
function f35() {
FuzzerInjectionPoint(34);
    ([4,-61572,9,1957989437,1073741824,128,-2]).pop();
FuzzerInjectionPoint(35);
    for (let v38 = 0; v38 < 5; v38++) {
FuzzerInjectionPoint(36);
        function f39() {
FuzzerInjectionPoint(37);
            return f39;
FuzzerInjectionPoint(38);
        }
FuzzerInjectionPoint(39);
        let v40 = new WebAssembly.Global({ value: "i32", mutable: true }, -401581884);
FuzzerInjectionPoint(40);
    }
FuzzerInjectionPoint(41);
    return f35;
FuzzerInjectionPoint(42);
}
FuzzerInjectionPoint(43);
const v41 = f35();
FuzzerInjectionPoint(44);
v41 ?? v41;
FuzzerInjectionPoint(45);
f35();
FuzzerInjectionPoint(46);
%OptimizeMaglevOnNextCall(f35);
FuzzerInjectionPoint(47);
f35();