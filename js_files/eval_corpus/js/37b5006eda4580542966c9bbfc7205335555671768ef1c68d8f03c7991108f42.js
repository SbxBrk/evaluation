
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new SharedArrayBuffer(0, { maxByteLength: 1073741824 });
FuzzerInjectionPoint(2);
const v7 = new Uint8ClampedArray(v5);
FuzzerInjectionPoint(3);
v7.reverse();
FuzzerInjectionPoint(4);
function f11() {
FuzzerInjectionPoint(5);
    try {
FuzzerInjectionPoint(6);
        Set.delete(f11);
FuzzerInjectionPoint(7);
    } catch(e13) {
FuzzerInjectionPoint(8);
        e13.stack;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    const v19 = {

        p(a16, a17) {
FuzzerInjectionPoint(12);
            let v18 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);
FuzzerInjectionPoint(13);
            return a17;
FuzzerInjectionPoint(14);
        },

    };
FuzzerInjectionPoint(16);
    v19["p"]();
FuzzerInjectionPoint(17);
    return Uint8ClampedArray;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f11();
FuzzerInjectionPoint(20);
const v23 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(21);
v23.h = v23;
FuzzerInjectionPoint(22);
function f24(a25, a26) {
FuzzerInjectionPoint(23);
    f11();
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
v23.toString = f24;
FuzzerInjectionPoint(26);
class C28 extends Set {

    [v23] = v23;

}
FuzzerInjectionPoint(29);
new Int16Array(1073741824);