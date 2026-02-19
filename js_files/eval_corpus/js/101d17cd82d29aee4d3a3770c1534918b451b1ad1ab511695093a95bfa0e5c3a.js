
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Uint32Array(127);
FuzzerInjectionPoint(2);
new BigInt64Array(11);
FuzzerInjectionPoint(3);
("valueOf").anchor();
FuzzerInjectionPoint(4);
function f8() {
FuzzerInjectionPoint(5);
    for (let v9 = 0; v9 < 5; v9++) {
FuzzerInjectionPoint(6);
        v9 - v9;
FuzzerInjectionPoint(7);
        function f11() {
FuzzerInjectionPoint(8);
            return f11;
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
        let v12 = new WebAssembly.Global({ value: "i32", mutable: true }, -401581884);
FuzzerInjectionPoint(11);
        let v13 = v12.value;
FuzzerInjectionPoint(12);
        v13++;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    return f8;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
new BigInt64Array(256);
FuzzerInjectionPoint(17);
%OptimizeMaglevOnNextCall(f8);
FuzzerInjectionPoint(18);
function F18() {
FuzzerInjectionPoint(19);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(20);
    this.d = -1736912896;
FuzzerInjectionPoint(21);
    this.h = -1736912896;
FuzzerInjectionPoint(22);
    this.a = -1736912896;
FuzzerInjectionPoint(23);
}
FuzzerInjectionPoint(24);
new BigUint64Array();
FuzzerInjectionPoint(25);
new Float64Array(0);
FuzzerInjectionPoint(26);
class C27 {

}
FuzzerInjectionPoint(28);
function f29() {
FuzzerInjectionPoint(29);
}
FuzzerInjectionPoint(30);
class C30 extends f29 {

}
FuzzerInjectionPoint(32);
const v31 = {};
FuzzerInjectionPoint(33);
function f32() {
FuzzerInjectionPoint(34);
    const v33 = [11,-46062,11,8402];
FuzzerInjectionPoint(35);
    Object.defineProperty(v33, 4, { writable: true, enumerable: true, value: v33 });
FuzzerInjectionPoint(36);
    for (let v34 = 0; v34 < 5; v34++) {
FuzzerInjectionPoint(37);
        v33[v34];
FuzzerInjectionPoint(38);
        class C39 {

            [135.54224513105692] = -2147483647;

        }
FuzzerInjectionPoint(41);
        const v40 = new C39();
FuzzerInjectionPoint(42);
        function f41(a42, a43, a44) {
FuzzerInjectionPoint(43);
            const v47 = {

                ...v40,

                set d(a46) {
FuzzerInjectionPoint(46);
                },

            };
FuzzerInjectionPoint(48);
        }
FuzzerInjectionPoint(49);
        f41(C39, "object", f41());
FuzzerInjectionPoint(50);
    }
FuzzerInjectionPoint(51);
    return v33;
FuzzerInjectionPoint(52);
}
FuzzerInjectionPoint(53);
f32();
FuzzerInjectionPoint(54);
f32();
FuzzerInjectionPoint(55);
%OptimizeMaglevOnNextCall(f32);
FuzzerInjectionPoint(56);
f32();