
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v4 = {

        __proto__: 0.0,

        ...0.0,

        ...-536870912,

        e: 0.0,

        g: -34899204,

        d: -536870912,

    };
FuzzerInjectionPoint(10);
    return v4;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);
f0();
FuzzerInjectionPoint(15);
class C8 {

}
FuzzerInjectionPoint(17);
new C8();
FuzzerInjectionPoint(18);
new C8();
FuzzerInjectionPoint(19);
new C8();
FuzzerInjectionPoint(20);
new Uint32Array();
FuzzerInjectionPoint(21);
new Uint8Array();
FuzzerInjectionPoint(22);
let v20 = {};
FuzzerInjectionPoint(23);
function f21() {
FuzzerInjectionPoint(24);
    const v22 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(25);
    v22.toReversed();
FuzzerInjectionPoint(26);
    const v24 = [53896,2,16,536870887,2146392764,4294967297,-4294967295];
FuzzerInjectionPoint(27);
    v24[2] = v24;
FuzzerInjectionPoint(28);
    const v25 = [54984];
FuzzerInjectionPoint(29);
    v24.concat(...v25, ...v25, ...v24, v25);
FuzzerInjectionPoint(30);
    for (let v27 = 0; v27 < 5; v27++) {
FuzzerInjectionPoint(31);
        v27 / v27;
FuzzerInjectionPoint(32);
        const v29 = v22[v27];
FuzzerInjectionPoint(33);
        v20--;
FuzzerInjectionPoint(34);
        [v29];
FuzzerInjectionPoint(35);
        function f32(a33, a34, a35) {
FuzzerInjectionPoint(36);
            return f32;
FuzzerInjectionPoint(37);
        }
FuzzerInjectionPoint(38);
        function f36() {
FuzzerInjectionPoint(39);
            const v37 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(40);
            for (let v38 = 0; v38 < 5; v38++) {
FuzzerInjectionPoint(41);
                const v39 = v37[v38];
FuzzerInjectionPoint(42);
                v39 ^ v39;
FuzzerInjectionPoint(43);
                v39 * v39;
FuzzerInjectionPoint(44);
            }
FuzzerInjectionPoint(45);
        }
FuzzerInjectionPoint(46);
        f36();
FuzzerInjectionPoint(47);
    }
FuzzerInjectionPoint(48);
    function f43(a44) {
FuzzerInjectionPoint(49);
    }
FuzzerInjectionPoint(50);
    f43();
FuzzerInjectionPoint(51);
    const v47 = [-1742816516,-40008];
FuzzerInjectionPoint(52);
    const v48 = [-12,127,-9007199254740992,1000,19700,-256,0,17757];
FuzzerInjectionPoint(53);
    const v49 = new WeakMap();
FuzzerInjectionPoint(54);
    function f50(a51, a52, a53) {
FuzzerInjectionPoint(55);
        const v54 = { [v49]: a52, d: v48, e: v47 };
FuzzerInjectionPoint(56);
    }
FuzzerInjectionPoint(57);
}
FuzzerInjectionPoint(58);
f21();
FuzzerInjectionPoint(59);
f21();
FuzzerInjectionPoint(60);
%OptimizeMaglevOnNextCall(f21);
FuzzerInjectionPoint(61);
f21();
FuzzerInjectionPoint(62);
[4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(63);
for (let v59 = 0; v59 < 5; v59++) {
FuzzerInjectionPoint(64);
}